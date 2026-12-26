"""
================================================================================
DeltaFlow Aegis Institutional - 30-Minute 30% Mean Reversion Engine (V1.0)
Target API: Delta Exchange India (https://api.india.delta.exchange)
WebSocket: wss://socket.india.delta.exchange

PREREQUISITE FOR RUNNING (In PowerShell or Terminal):
    pip install websockets

STRATEGY MATHEMATICS (30-Min Candle Reversal):
1. CANDLE DISCOVERY & RANGE MEASUREMENT:
   - Evaluates completed 30-minute candles (Resolution = 30m / 1800s).
   - Candle Total Range = High - Low.
   - Requires minimum expansion range (e.g., >= $4.00 on ETH / >= $80 on BTC) to filter flat chop.

2. MEAN REVERSION ENTRY LOGIC (Upon 30m Candle Close):
   - CASE A: BULLISH EXPANSION CANDLE (Close > Open)
     * Market pushed aggressively up.
     * Strategy anticipates a healthy 30% retracement of the candle's full range.
     * Entry: SHORT at Market immediately upon candle close.
     * Reversal Target (TP): Entry Price - (0.30 * Candle Range)
     * Stop Loss (SL): Entry Price + (0.30 * Candle Range) [Strict 1:1 Risk/Reward]

   - CASE B: BEARISH EXPANSION CANDLE (Close < Open)
     * Market pushed aggressively down.
     * Strategy anticipates a healthy 30% bounce of the candle's full range.
     * Entry: LONG at Market immediately upon candle close.
     * Reversal Target (TP): Entry Price + (0.30 * Candle Range)
     * Stop Loss (SL): Entry Price - (0.30 * Candle Range) [Strict 1:1 Risk/Reward]

3. INSTITUTIONAL EXECUTION & RISK ARCHITECTURE:
   - Maker Take Profit limit order (0.02% maker fee rebate) with reduce_only: true.
   - Hard server-side Stop-Market order on Delta Exchange with reduce_only: true.
   - Strict position synchronization every 4 seconds.
   - Dynamic Jump-to-Breakeven at 50% target progression.
   - Safe one-trade-per-candle discipline (avoids duplicate fills).
================================================================================
"""

import asyncio
import json
import time
import hmac
import hashlib
import urllib.request
import urllib.error
from collections import deque

try:
    import websockets
except ImportError:
    print("\n" + "=" * 70)
    print("❌ MISSING DEPENDENCY: websockets library is required.")
    print("👉 Please run this command in your PowerShell / Command Prompt:")
    print("       pip install websockets")
    print("=" * 70 + "\n")
    raise SystemExit(1)

# ============================================================================
# CONFIGURATION
# ============================================================================
API_KEY = "YOUR_DELTA_INDIA_API_KEY"
API_SECRET = "YOUR_DELTA_INDIA_API_SECRET"
BASE_URL = "https://api.india.delta.exchange"
WS_URL = "wss://socket.india.delta.exchange"

SYMBOL = "ETHUSD"             # Target symbol (ETHUSD or BTCUSD)
ORDER_SIZE = 2                # Contracts / lots per trade
CANDLE_TIMEFRAME_SEC = 1800   # 30 Minutes = 1800 seconds
REVERSAL_FACTOR = 0.30        # 30% of full candle range for TP & SL
MIN_CANDLE_RANGE_USD = 4.0    # Minimum candle range ($) to qualify as an impulse move

# Optional: Enable Jump-to-Breakeven when price moves 50% towards TP
ENABLE_BREAKEVEN_STEP = True

# ============================================================================
# 30-MINUTE 30% REVERSION ENGINE
# ============================================================================
class Candle30mReversionBot:
    def __init__(self):
        # Live Feed State
        self.best_bid = 0.0
        self.best_ask = 0.0
        self.last_price = 0.0
        self.last_tick_time = time.time()

        # 30-Minute Candle Tracking
        self.candles_30m = deque(maxlen=48)
        self.current_candle = None
        self.last_evaluated_candle_time = 0

        # Position State (Synchronized with Delta Exchange)
        self.in_position = False
        self.position_side = None           # "BUY" (Long) or "SELL" (Short)
        self.entry_price = 0.0
        self.remaining_qty = 0
        self.current_stop_price = 0.0
        self.tp_target_price = 0.0
        self.server_stop_order_id = None
        self.tp_order_id = None
        self.breakeven_locked = False
        self.last_sync_time = 0.0

        # Connection Handle
        self.ws = None
        self.running = True

    # ------------------------------------------------------------------------
    # API AUTHENTICATION & REST CALLS
    # ------------------------------------------------------------------------
    def _generate_signature(self, method: str, path: str, payload_str: str, timestamp: str) -> str:
        signature_data = method + timestamp + path + payload_str
        return hmac.new(
            API_SECRET.encode('utf-8'),
            signature_data.encode('utf-8'),
            hashlib.sha256
        ).hexdigest()

    def _sync_http_call(self, method: str, path: str, payload: dict = None) -> dict:
        timestamp = str(int(time.time()))
        payload_str = json.dumps(payload) if payload else ""
        signature = self._generate_signature(method, path, payload_str, timestamp)

        headers = {
            "api-key": API_KEY,
            "signature": signature,
            "timestamp": timestamp,
            "Content-Type": "application/json",
            "User-Agent": "DeltaFlow-30mReversion/1.0"
        }

        url = f"{BASE_URL}{path}"
        data_bytes = payload_str.encode('utf-8') if payload_str else None
        req = urllib.request.Request(url, data=data_bytes, headers=headers, method=method)

        try:
            with urllib.request.urlopen(req, timeout=5) as resp:
                resp_text = resp.read().decode('utf-8')
                return json.loads(resp_text)
        except urllib.error.HTTPError as e:
            try:
                err_text = e.read().decode('utf-8')
                return json.loads(err_text)
            except Exception:
                return {"success": False, "error": f"HTTP {e.code}: {e.reason}"}
        except Exception as e:
            return {"success": False, "error": str(e)}

    async def _send_request(self, method: str, path: str, payload: dict = None) -> dict:
        return await asyncio.to_thread(self._sync_http_call, method, path, payload)

    # ------------------------------------------------------------------------
    # 30-MINUTE CANDLE SEEDING & REAL-TIME AGGREGATION
    # ------------------------------------------------------------------------
    async def seed_historical_30m_candles(self):
        """Fetches historical 30m candles from Delta REST API on startup."""
        now = int(time.time())
        start = now - (3600 * 24)  # Last 24 hours
        path = f"/v2/history/candles?symbol={SYMBOL}&resolution=30m&start={start}&end={now}"
        print(f"📊 [WARMUP] Fetching 30m historical candles from Delta for {SYMBOL}...")

        try:
            url = f"{BASE_URL}{path}"
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})

            def _fetch():
                with urllib.request.urlopen(req, timeout=6) as resp:
                    return json.loads(resp.read().decode('utf-8'))

            data = await asyncio.to_thread(_fetch)
            if data.get("success"):
                raw = data.get("result", [])
                raw.sort(key=lambda c: c.get("time", 0))
                for c in raw[-24:]:
                    self.candles_30m.append({
                        "time": int(c.get("time")),
                        "open": float(c.get("open")),
                        "high": float(c.get("high")),
                        "low": float(c.get("low")),
                        "close": float(c.get("close")),
                        "volume": float(c.get("volume", 0))
                    })
                print(f"✅ [WARMUP] Successfully loaded {len(self.candles_30m)} 30m candles.")
                if self.candles_30m:
                    last_c = self.candles_30m[-1]
                    rng = last_c["high"] - last_c["low"]
                    c_type = "BULL" if last_c["close"] >= last_c["open"] else "BEAR"
                    print(f"📌 [PREVIOUS 30m BAR] {c_type} | Open: ${last_c['open']:.2f} High: ${last_c['high']:.2f} Low: ${last_c['low']:.2f} Close: ${last_c['close']:.2f} | Full Range: ${rng:.2f} (30% Target = ${rng*0.30:.2f})")
            else:
                print(f"⚠️ [WARMUP] Could not seed candles: {data.get('error')}. Accumulating live bars.")
        except Exception as e:
            print(f"⚠️ [WARMUP EXCEPTION] {e}. Accumulating live bars.")

    def process_tick_candle(self, price: float, volume: float = 0.0):
        """Builds and checks 30-minute boundary completions in real time."""
        # Align to 30-minute bucket (00:00, 00:30, 01:00, etc.)
        current_candle_bucket = int(time.time() // CANDLE_TIMEFRAME_SEC) * CANDLE_TIMEFRAME_SEC

        if self.current_candle is None:
            self.current_candle = {
                "time": current_candle_bucket,
                "open": price,
                "high": price,
                "low": price,
                "close": price,
                "volume": volume
            }
            return

        # Check if 30-minute period completed
        if current_candle_bucket > self.current_candle["time"]:
            completed_candle = self.current_candle.copy()
            self.candles_30m.append(completed_candle)

            # Start fresh 30m candle
            self.current_candle = {
                "time": current_candle_bucket,
                "open": price,
                "high": price,
                "low": price,
                "close": price,
                "volume": volume
            }

            # Fire the 30-minute reversal signal evaluator
            asyncio.create_task(self.evaluate_30m_candle_close(completed_candle))
        else:
            # Update live accumulating 30m candle
            self.current_candle["high"] = max(self.current_candle["high"], price)
            self.current_candle["low"] = min(self.current_candle["low"], price)
            self.current_candle["close"] = price
            self.current_candle["volume"] += volume

    # ------------------------------------------------------------------------
    # 30-MINUTE 30% REVERSAL EVALUATOR
    # ------------------------------------------------------------------------
    async def evaluate_30m_candle_close(self, candle: dict):
        """Called the exact second a 30-minute candle closes."""
        candle_time = candle["time"]
        if candle_time == self.last_evaluated_candle_time:
            return
        self.last_evaluated_candle_time = candle_time

        c_open = candle["open"]
        c_high = candle["high"]
        c_low = candle["low"]
        c_close = candle["close"]
        full_range = c_high - c_low

        reversal_delta = round(full_range * REVERSAL_FACTOR, 2)

        print("\n" + "=" * 70)
        print(f"🔔 [30-MINUTE CANDLE CLOSED] Time Bucket: {time.strftime('%H:%M:%S', time.localtime(candle_time))}")
        print(f"   Open: ${c_open:.2f} | High: ${c_high:.2f} | Low: ${c_low:.2f} | Close: ${c_close:.2f}")
        print(f"   Full Candle Range: ${full_range:.2f} | 30% Reversal Target = ${reversal_delta:.2f}")
        print("=" * 70)

        # Filter out flat dojis / low volatility candles
        if full_range < MIN_CANDLE_RANGE_USD:
            print(f"⚠️ [IGNORED] Candle range ${full_range:.2f} < minimum ${MIN_CANDLE_RANGE_USD:.2f}. Too small to trade safely.\n")
            return

        # If already in an active trade, do not stack/overlap positions
        if self.in_position:
            print("ℹ️ [SKIPPED] Bot is already managing an active open position. Letting it play out.\n")
            return

        # CASE 1: BULLISH EXPANSION CANDLE (Close > Open) -> ENTER REVERSAL SHORT
        if c_close > c_open:
            print(f"🟢 [BULLISH CANDLE DETECTED] Price expanded UP by +${c_close - c_open:.2f}.")
            print(f"🎯 [STRATEGY TRIGGER] Entering SHORT to capture 30% Pullback Reversal (${reversal_delta:.2f})!")
            await self.enter_position(
                side="SELL",
                reversal_delta=reversal_delta,
                full_range=full_range,
                candle_type="BULLISH"
            )

        # CASE 2: BEARISH EXPANSION CANDLE (Close < Open) -> ENTER REVERSAL LONG
        elif c_close < c_open:
            print(f"🔴 [BEARISH CANDLE DETECTED] Price expanded DOWN by -${c_open - c_close:.2f}.")
            print(f"🎯 [STRATEGY TRIGGER] Entering LONG to capture 30% Bounce Reversal (${reversal_delta:.2f})!")
            await self.enter_position(
                side="BUY",
                reversal_delta=reversal_delta,
                full_range=full_range,
                candle_type="BEARISH"
            )
        else:
            print("⚪ [DOJI CANDLE] Close == Open. Neutral candle, no clear direction.\n")

    # ------------------------------------------------------------------------
    # POSITION & ORDER MANAGEMENT
    # ------------------------------------------------------------------------
    async def enter_position(self, side: str, reversal_delta: float, full_range: float, candle_type: str):
        if self.in_position:
            return

        entry_side = "buy" if side == "BUY" else "sell"
        est_price = self.best_ask if side == "BUY" else self.best_bid
        if est_price <= 0:
            est_price = self.last_price

        # Clean entry IOC market order
        entry_payload = {
            "product_symbol": SYMBOL,
            "size": int(ORDER_SIZE),
            "side": entry_side,
            "order_type": "market_order",
            "time_in_force": "ioc"
        }
        res = await self._send_request("POST", "/v2/orders", entry_payload)
        if not res.get("success"):
            print(f"❌ [ENTRY REJECTED] Delta rejected order: {res.get('error')}")
            return

        self.in_position = True
        self.position_side = side
        self.remaining_qty = ORDER_SIZE
        self.entry_price = float(res.get("result", {}).get("average_fill_price") or est_price)
        self.breakeven_locked = False

        # 30% TP & 30% SL Calculation (Strict 1:1 Risk/Reward)
        if side == "BUY":
            # Long Reversal: TP is above, SL is below
            self.tp_target_price = round(self.entry_price + reversal_delta, 2)
            self.current_stop_price = round(self.entry_price - reversal_delta, 2)
        else:
            # Short Reversal: TP is below, SL is above
            self.tp_target_price = round(self.entry_price - reversal_delta, 2)
            self.current_stop_price = round(self.entry_price + reversal_delta, 2)

        print(f"\n🚀 [FILLED {side}] {ORDER_SIZE} lots @ ${self.entry_price:.2f}")
        print(f"   🎯 30% Reversal Target (TP): ${self.tp_target_price:.2f} (+${reversal_delta:.2f})")
        print(f"   🛡️ 30% Stop Loss (SL):       ${self.current_stop_price:.2f} (-${reversal_delta:.2f})")

        # 1. Place Resting Maker TP (0.02% Fee Rebate, Reduce-Only)
        await self.place_maker_tp(self.tp_target_price, self.remaining_qty)

        # 2. Place Hard Server-Side Stop Loss on Delta (Reduce-Only)
        await self.place_server_stop_loss(self.current_stop_price, self.remaining_qty)

    async def place_maker_tp(self, price: float, size: int):
        """Places a Post-Only Reduce-Only Limit Order to exit at 0.02% Maker fee."""
        if size <= 0 or not self.in_position:
            return

        exit_side = "sell" if self.position_side == "BUY" else "buy"
        payload = {
            "product_symbol": SYMBOL,
            "size": int(size),
            "side": exit_side,
            "order_type": "limit_order",
            "limit_price": str(round(price, 2)),
            "post_only": "true",
            "reduce_only": "true",
            "time_in_force": "gtc"
        }
        res = await self._send_request("POST", "/v2/orders", payload)
        if res.get("success"):
            self.tp_order_id = res.get("result", {}).get("id")
            print(f"💎 [MAKER TP ACTIVE] Limit {exit_side.upper()} @ ${price:.2f} ({size} lots) | Maker 0.02% Fee (ID: {self.tp_order_id})")

    async def cancel_maker_tp(self):
        if self.tp_order_id:
            await self._send_request("DELETE", "/v2/orders", {"id": self.tp_order_id, "product_symbol": SYMBOL})
            self.tp_order_id = None

    async def place_server_stop_loss(self, stop_price: float, size: int):
        """Registers a server-side Stop-Market order directly on Delta Exchange."""
        if size <= 0 or not self.in_position:
            return

        exit_side = "sell" if self.position_side == "BUY" else "buy"
        payload = {
            "product_symbol": SYMBOL,
            "size": int(size),
            "side": exit_side,
            "order_type": "market_order",
            "stop_order_type": "stop_loss_order",
            "stop_price": str(round(stop_price, 2)),
            "stop_trigger_method": "mark_price",
            "reduce_only": "true",
            "time_in_force": "gtc"
        }
        res = await self._send_request("POST", "/v2/orders", payload)
        if res.get("success"):
            self.server_stop_order_id = res.get("result", {}).get("id")
            print(f"🛡️ [SERVER STOP ACTIVE] Delta Hard Stop {exit_side.upper()} @ ${stop_price:.2f} (ID: {self.server_stop_order_id})")

    async def cancel_server_stop_loss(self):
        if self.server_stop_order_id:
            await self._send_request("DELETE", "/v2/orders", {"id": self.server_stop_order_id, "product_symbol": SYMBOL})
            self.server_stop_order_id = None

    async def update_server_stop_loss(self, new_stop_price: float, size: int):
        await self.cancel_server_stop_loss()
        await self.place_server_stop_loss(new_stop_price, size)

    async def close_full_position(self, reason: str):
        """Emergency or normal market exit with reduce_only: true."""
        await self.cancel_maker_tp()
        await self.cancel_server_stop_loss()

        exit_side = "sell" if self.position_side == "BUY" else "buy"
        if self.remaining_qty > 0:
            payload = {
                "product_symbol": SYMBOL,
                "size": int(self.remaining_qty),
                "side": exit_side,
                "order_type": "market_order",
                "reduce_only": "true",
                "time_in_force": "ioc"
            }
            await self._send_request("POST", "/v2/orders", payload)

        pnl_usd = (self.last_price - self.entry_price) * self.remaining_qty if self.position_side == "BUY" else \
                  (self.entry_price - self.last_price) * self.remaining_qty
        print(f"\n⚡ [POSITION EXITED] Reason: {reason} | Net PnL: ${pnl_usd:+.2f} | Exit: ${self.last_price:.2f}\n")

        self.in_position = False
        self.position_side = None
        self.remaining_qty = 0
        self.tp_order_id = None
        self.server_stop_order_id = None

    async def manage_open_position(self):
        """Continuously monitors open trade and jumps stop to breakeven if price hits 50% target."""
        if not self.in_position or self.last_price == 0.0:
            return

        # Check TP Hit
        tp_filled = False
        if self.position_side == "BUY" and self.last_price >= self.tp_target_price:
            tp_filled = True
        elif self.position_side == "SELL" and self.last_price <= self.tp_target_price:
            tp_filled = True

        if tp_filled:
            print("🏆 [30% REVERSAL HIT] Take-Profit reached! Closing position with profit.")
            await self.close_full_position("30%_REVERSAL_TP_HIT")
            return

        # Optional: Jump to Breakeven at 50% target progression
        if ENABLE_BREAKEVEN_STEP and not self.breakeven_locked:
            target_distance = abs(self.tp_target_price - self.entry_price)
            halfway_distance = target_distance * 0.50

            halfway_hit = False
            if self.position_side == "BUY" and (self.last_price - self.entry_price) >= halfway_distance:
                halfway_hit = True
            elif self.position_side == "SELL" and (self.entry_price - self.last_price) >= halfway_distance:
                halfway_hit = True

            if halfway_hit:
                self.breakeven_locked = True
                fee_buffer = self.entry_price * 0.0001
                be_stop = round(self.entry_price + fee_buffer if self.position_side == "BUY" else self.entry_price - fee_buffer, 2)
                self.current_stop_price = be_stop
                print(f"🛡️ [BREAKEVEN ACTIVE] Price achieved 50% of reversal! Stop jumped to Entry ${be_stop:.2f} (Risk-Free).")
                await self.update_server_stop_loss(self.current_stop_price, self.remaining_qty)

        # Check Stop Loss Hit (Backup to Server Stop)
        sl_hit = False
        if self.position_side == "BUY" and self.last_price <= self.current_stop_price:
            sl_hit = True
        elif self.position_side == "SELL" and self.last_price >= self.current_stop_price:
            sl_hit = True

        if sl_hit:
            print("🛑 [STOP LOSS HIT] Price reached 30% risk limit boundary.")
            await self.close_full_position("30%_STOP_LOSS_HIT")
            return

    # ------------------------------------------------------------------------
    # EXCHANGE POSITION SYNC
    # ------------------------------------------------------------------------
    async def sync_exchange_position(self):
        """Polls Delta Exchange to mirror exchange positions exactly."""
        self.last_sync_time = time.time()
        res = await self._send_request("GET", "/v2/positions/margined")
        if not res.get("success"):
            res = await self._send_request("GET", "/v2/positions")

        if res.get("success"):
            positions = res.get("result", [])
            found = False
            for p in positions:
                sym = p.get("product_symbol") or p.get("symbol")
                if sym == SYMBOL:
                    size = float(p.get("size", 0))
                    if size != 0:
                        found = True
                        prev_side = self.position_side
                        prev_qty = self.remaining_qty
                        self.in_position = True
                        self.position_side = "BUY" if size > 0 else "SELL"
                        self.remaining_qty = int(abs(size))
                        entry_p = p.get("entry_price") or p.get("avg_entry_price")
                        if entry_p:
                            self.entry_price = float(entry_p)

                        if prev_side != self.position_side or prev_qty != self.remaining_qty:
                            print(f"🔄 [LIVE SYNC] Delta Position: {self.position_side} ({self.remaining_qty} contracts @ ${self.entry_price:.2f})")
                        return

            if not found and self.in_position:
                print("ℹ️ [DELTA SYNC] Position is flat on exchange. Cleaning up resting orders...")
                await self.cancel_maker_tp()
                await self.cancel_server_stop_loss()
                self.in_position = False
                self.position_side = None
                self.remaining_qty = 0

    async def cleanup_all_stale_orders(self):
        print(f"🧹 [CLEANUP] Purging any stale orders for {SYMBOL} on Delta Exchange...")
        res = await self._send_request("DELETE", "/v2/orders/all", {"product_symbol": SYMBOL})
        if res.get("success"):
            print("✅ [CLEANUP] Order book cleared of all orphan orders.")
        self.tp_order_id = None
        self.server_stop_order_id = None

    # ------------------------------------------------------------------------
    # WEBSOCKET STREAMING
    # ------------------------------------------------------------------------
    async def stream_market_data(self):
        subscribe_msg = {
            "type": "subscribe",
            "payload": {
                "channels": [
                    {"name": "v2/ticker", "symbols": [SYMBOL]},
                    {"name": "l2_updates", "symbols": [SYMBOL]},
                    {"name": "all_trades", "symbols": [SYMBOL]}
                ]
            }
        }

        while self.running:
            try:
                print(f"🔌 [WS CONNECTING] Connecting to Delta Exchange ({SYMBOL})...")
                async with websockets.connect(
                    WS_URL,
                    ping_interval=10,
                    ping_timeout=5,
                    close_timeout=3
                ) as ws:
                    self.ws = ws
                    await ws.send(json.dumps(subscribe_msg))
                    print(f"✅ [WS CONNECTED] Subscribed to {SYMBOL} Live Feeds.")
                    self.last_tick_time = time.time()

                    async for raw_msg in ws:
                        self.last_tick_time = time.time()
                        msg = json.loads(raw_msg)
                        channel = msg.get("channel") or msg.get("type")

                        if channel == "v2/ticker":
                            data = msg.get("data", msg)
                            close_p = data.get("close") or data.get("mark_price")
                            if close_p:
                                self.last_price = float(close_p)
                                self.process_tick_candle(self.last_price)
                                if self.in_position:
                                    await self.manage_open_position()

                        elif channel == "l2_updates":
                            bids = msg.get("bids", [])[:1]
                            asks = msg.get("asks", [])[:1]
                            if bids and asks:
                                self.best_bid = float(bids[0][0])
                                self.best_ask = float(asks[0][0])

                        elif channel in ("all_trades", "trades") or "trades" in msg:
                            trade_list = msg.get("trades") if isinstance(msg.get("trades"), list) else [msg]
                            for t in trade_list:
                                price = float(t.get("price", self.last_price))
                                size = float(t.get("size", 1.0))
                                self.process_tick_candle(price, size)
                                if self.in_position:
                                    await self.manage_open_position()

            except Exception as e:
                print(f"⚠️ [WS DISCONNECTED] Connection interrupted: {e}. Reconnecting in 2s...")
                await asyncio.sleep(2)

    # ------------------------------------------------------------------------
    # COCKPIT LOGGER
    # ------------------------------------------------------------------------
    async def cockpit_logger(self):
        while self.running:
            await asyncio.sleep(5)
            await self.sync_exchange_position()

            now = int(time.time())
            seconds_into_30m = now % CANDLE_TIMEFRAME_SEC
            seconds_remaining = CANDLE_TIMEFRAME_SEC - seconds_into_30m
            mins_rem = seconds_remaining // 60
            secs_rem = seconds_remaining % 60

            # Current candle range
            if self.current_candle:
                cur_rng = self.current_candle["high"] - self.current_candle["low"]
                cur_status = f"Live 30m Candle: Range ${cur_rng:.2f} (High ${self.current_candle['high']:.2f} / Low ${self.current_candle['low']:.2f}) | Next Close in {mins_rem:02d}m {secs_rem:02d}s"
            else:
                cur_status = f"Next 30m Close in {mins_rem:02d}m {secs_rem:02d}s"

            if self.in_position:
                pnl_bps = ((self.last_price - self.entry_price) / self.entry_price) * 10000.0 if self.position_side == "BUY" else \
                          ((self.entry_price - self.last_price) / self.entry_price) * 10000.0
                pos_status = f"⚡ [{self.position_side}] {self.remaining_qty} lots @ ${self.entry_price:.2f} | PnL: {pnl_bps:+.1f} bps | Target: ${self.tp_target_price:.2f} | Stop: ${self.current_stop_price:.2f}"
            else:
                pos_status = "FLAT (Waiting for 30m Candle Close)"

            print(f"📊 [30m REVERSION] {SYMBOL}: ${self.last_price:.2f} | {pos_status} | {cur_status}")

    # ------------------------------------------------------------------------
    # BOOTSTRAP
    # ------------------------------------------------------------------------
    async def start(self):
        print("=" * 80)
        print("DeltaFlow 30-Minute 30% Mean Reversion Engine (V1.0)")
        print(f"Target Symbol: {SYMBOL} | Order Size: {ORDER_SIZE} lots")
        print(f"Strategy: Reversal of 30% of completed 30-minute candle full range")
        print(f"Target Profit: +30% of Candle Range (Maker 0.02% Fee)")
        print(f"Stop Loss:     -30% of Candle Range (Strict 1:1 Risk/Reward, Server Stop)")
        print("=" * 80)

        await self.cleanup_all_stale_orders()
        await self.seed_historical_30m_candles()
        await self.sync_exchange_position()

        await asyncio.gather(
            self.stream_market_data(),
            self.cockpit_logger()
        )

if __name__ == "__main__":
    bot = Candle30mReversionBot()
    asyncio.run(bot.start())
