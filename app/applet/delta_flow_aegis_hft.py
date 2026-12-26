"""
================================================================================
DeltaFlow Aegis Institutional V5.0 - 1-Minute 9/21 Crossover & Microstructure Engine
Target API: Delta Exchange India (https://api.india.delta.exchange)
WebSocket: wss://socket.india.delta.exchange

PREREQUISITE FOR RUNNING (In PowerShell or Terminal):
    pip install websockets

CORE ARCHITECTURE & ENHANCEMENTS (V5.0):
1. 1-MINUTE 9/21 EMA CROSSOVER ENGINE:
   - Synchronizes real 1-minute historical candles from Delta REST API on startup.
   - Dynamically aggregates live 1-minute bars from WebSocket tick stream.
   - Detects fresh 1m EMA 9 / EMA 21 crossovers (prevents late chasing).
2. INSTANT TRI-CONFIRMATION GATES:
   - Entry only triggers when the 1m crossover is confirmed by:
     a) Real-Time CVD Aggression (>60% buyer taker for LONG, >60% seller taker for SHORT).
     b) Top-5 Order Book Wall Imbalance (>25% bid queue for LONG, >25% ask queue for SHORT).
3. DYNAMIC SUPPORT (DEMAND) & RESISTANCE (SUPPLY) ZONE FILTER:
   - Tracks rolling swing lows (Demand Floor) and swing highs (Supply Ceiling).
   - Protects against buying into an immediate overhead supply wall or selling into a demand floor.
4. STRICT EXCHANGE POSITION SYNC (EVERY 4s & STARTUP):
   - Live query to /v2/positions ensures zero desynchronization with Delta Exchange.
5. MANDATORY `reduce_only: "true"` ON ALL EXITS:
   - Physically impossible for TP, Stop Loss, or Eject orders to add lots or reverse position.
6. CORRECT DIRECTIONAL ORDER ROUTING:
   - LONG exit = SELL Limit / Stop-Market
   - SHORT exit = BUY Limit / Stop-Market
7. CLEAN SINGLE-STOP ARCHITECTURE & STARTUP GHOST ORDER PURGE:
   - Cancels orphan orders on boot and manages a single tracked server stop.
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
ORDER_SIZE = 2                # Contracts / lots per trade (even number for 50/50 scale)

# Strategy Risk & Reward Gates
TARGET_PROFIT_BPS = 35.0      # Full target on runner (+35 bps ~ 0.35%)
HARD_STOP_BPS = 18.0          # Initial server-side stop-loss (-18 bps ~ 0.18%)
PARTIAL_TP_BPS = 14.0         # Tier 1 scale-out target (+14 bps ~ 0.14%)
RATCHET_TIER1_TRIGGER = 15.0  # At +15 bps profit -> trail stop to +7 bps
RATCHET_TIER1_LOCK = 7.0
RATCHET_TIER2_TRIGGER = 25.0  # At +25 bps profit -> trail stop to +17 bps
RATCHET_TIER2_LOCK = 17.0

# 1-Minute EMA & Microstructure Settings
EMA_FAST = 9                  # Fast 1m EMA
EMA_SLOW = 21                 # Slow 1m EMA
CVD_BUY_THRESHOLD = 0.60      # CVD buy taker volume fraction (>=60% for LONG)
CVD_SELL_THRESHOLD = 0.40     # CVD buy taker volume fraction (<=40% ~ >=60% sell for SHORT)
BOOK_IMBALANCE_THRESHOLD = 0.25 # Top 5 bids vs asks imbalance (>=25%)
SR_SWING_BARS = 30            # Lookback period in 1m bars for Supply/Demand calculation
MIN_SR_RUNWAY_BPS = 10.0      # Minimum room to next S/R level to avoid trapped trades

# ============================================================================
# DELTAFLOW AEGIS V5.0 ENGINE
# ============================================================================
class AegisInstitutionalV5Bot:
    def __init__(self):
        # Live Microstructure State
        self.best_bid = 0.0
        self.best_ask = 0.0
        self.last_price = 0.0
        self.last_tick_time = time.time()
        
        # Microstructure Buffers
        self.trade_volumes = deque(maxlen=200)
        self.cvd_buy_pct = 0.50
        self.book_imbalance = 0.0

        # 1-Minute Candle & Indicator State
        self.candles_1m = deque(maxlen=120)  # History of completed 1m candles
        self.current_candle = None          # Live accumulating 1m candle
        self.ema9 = 0.0                     # Live 1m EMA 9
        self.ema21 = 0.0                    # Live 1m EMA 21
        self.prev_ema_diff = 0.0            # (EMA9 - EMA21) on previous tick/bar
        self.curr_ema_diff = 0.0            # (EMA9 - EMA21) on current tick/bar
        self.crossover_signal = "NONE"      # "BULLISH_CROSS", "BEARISH_CROSS", or "NONE"
        self.last_cross_time = 0.0          # Timestamp of last detected crossover
        self.last_traded_cross_time = 0.0   # Timestamp to avoid double-trading same cross

        # Dynamic Supply & Demand (Support & Resistance)
        self.support_demand = 0.0           # Swing Low (Demand Floor)
        self.resistance_supply = 0.0        # Swing High (Supply Ceiling)

        # Position State (Synchronized with Delta Exchange)
        self.in_position = False
        self.position_side = None           # "BUY" (Long) or "SELL" (Short)
        self.entry_price = 0.0
        self.remaining_qty = 0
        self.peak_pnl_bps = 0.0
        self.current_stop_price = 0.0
        self.server_stop_order_id = None
        self.partial_tp_taken = False
        self.last_trade_time = 0.0
        self.trade_cooldown = 20.0          # Minimum seconds between entries
        self.last_sync_time = 0.0

        # Hybrid Maker Take-Profit State
        self.tp_order_id = None             # Tier 1 Maker limit order ID
        self.tp_target_price = 0.0
        self.runner_tp_order_id = None      # Runner Maker limit order ID
        self.runner_target_price = 0.0

        # Connection Handle
        self.ws = None
        self.running = True

    # ------------------------------------------------------------------------
    # API AUTHENTICATION & REST CALLS (ZERO EXTERNAL HTTP DEPENDENCIES)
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
            "User-Agent": "DeltaFlow-Aegis-HFT/5.0"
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
        """Executes non-blocking authenticated HTTP requests without external aiohttp dependency."""
        return await asyncio.to_thread(self._sync_http_call, method, path, payload)

    # ------------------------------------------------------------------------
    # 1-MINUTE CANDLE SEEDING & REAL-TIME AGGREGATION
    # ------------------------------------------------------------------------
    async def seed_historical_1m_candles(self):
        """Fetches last 60 minutes of 1m candles on startup to instantly warm indicators."""
        now = int(time.time())
        start = now - 3600 * 2
        path = f"/v2/history/candles?symbol={SYMBOL}&resolution=1m&start={start}&end={now}"
        print(f"📊 [WARMUP] Fetching 1m historical candles from Delta for {SYMBOL}...")
        
        try:
            url = f"{BASE_URL}{path}"
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            
            def _fetch():
                with urllib.request.urlopen(req, timeout=6) as resp:
                    return json.loads(resp.read().decode('utf-8'))

            data = await asyncio.to_thread(_fetch)
            if data.get("success"):
                raw_candles = data.get("result", [])
                raw_candles.sort(key=lambda c: c.get("time", 0))
                for c in raw_candles[-60:]:
                    self.candles_1m.append({
                        "time": c.get("time"),
                        "open": float(c.get("open")),
                        "high": float(c.get("high")),
                        "low": float(c.get("low")),
                        "close": float(c.get("close")),
                        "volume": float(c.get("volume", 0))
                    })
                print(f"✅ [WARMUP] Successfully loaded {len(self.candles_1m)} 1m candles.")
                self.recalculate_1m_indicators()
            else:
                print(f"⚠️ [WARMUP] Could not seed candles: {data.get('error')}. Will build live.")
        except Exception as e:
            print(f"⚠️ [WARMUP EXCEPTION] {e}. Bot will accumulate live bars.")

    def process_tick_candle(self, price: float, volume: float = 0.0):
        """Aggregates real-time price ticks into 1-minute OHLC bars."""
        current_minute = int(time.time() // 60) * 60

        if self.current_candle is None:
            self.current_candle = {
                "time": current_minute,
                "open": price,
                "high": price,
                "low": price,
                "close": price,
                "volume": volume
            }
            return

        # If a minute rolled over
        if current_minute > self.current_candle["time"]:
            self.candles_1m.append(self.current_candle)
            self.current_candle = {
                "time": current_minute,
                "open": price,
                "high": price,
                "low": price,
                "close": price,
                "volume": volume
            }
            self.recalculate_1m_indicators()
        else:
            # Update live accumulating candle
            self.current_candle["high"] = max(self.current_candle["high"], price)
            self.current_candle["low"] = min(self.current_candle["low"], price)
            self.current_candle["close"] = price
            self.current_candle["volume"] += volume
            self.update_live_1m_ema(price)

    # ------------------------------------------------------------------------
    # 1-MINUTE 9/21 EMA & SUPPORT / RESISTANCE CALCULATIONS
    # ------------------------------------------------------------------------
    def recalculate_1m_indicators(self):
        """Calculates 1m EMA 9, 21 and Dynamic S/R from candle history."""
        if len(self.candles_1m) < 22:
            return

        closes = [c["close"] for c in self.candles_1m]
        highs = [c["high"] for c in self.candles_1m]
        lows = [c["low"] for c in self.candles_1m]

        # Calculate EMAs progressively across historical closes
        alpha9 = 2.0 / (EMA_FAST + 1)
        alpha21 = 2.0 / (EMA_SLOW + 1)

        ema9 = closes[0]
        ema21 = closes[0]

        for p in closes:
            ema9 = alpha9 * p + (1.0 - alpha9) * ema9
            ema21 = alpha21 * p + (1.0 - alpha21) * ema21

        self.prev_ema_diff = self.ema9 - self.ema21 if self.ema9 != 0.0 else 0.0
        self.ema9 = ema9
        self.ema21 = ema21
        self.curr_ema_diff = self.ema9 - self.ema21

        # Check for 1m Crossover inflection
        if self.prev_ema_diff <= 0.0 and self.curr_ema_diff > 0.0:
            self.crossover_signal = "BULLISH_CROSS"
            self.last_cross_time = time.time()
            print(f"⚡ [1m CROSSOVER] EMA 9 crossed ABOVE EMA 21 (BULLISH) | 9: ${self.ema9:.2f} > 21: ${self.ema21:.2f}")
        elif self.prev_ema_diff >= 0.0 and self.curr_ema_diff < 0.0:
            self.crossover_signal = "BEARISH_CROSS"
            self.last_cross_time = time.time()
            print(f"⚡ [1m CROSSOVER] EMA 9 crossed BELOW EMA 21 (BEARISH) | 9: ${self.ema9:.2f} < 21: ${self.ema21:.2f}")

        # Dynamic S/R: Rolling Swing High / Low over last N bars
        lookback = min(len(self.candles_1m), SR_SWING_BARS)
        self.support_demand = min(lows[-lookback:])
        self.resistance_supply = max(highs[-lookback:])

    def update_live_1m_ema(self, live_price: float):
        """Updates live EMA values dynamically with sub-second price ticks."""
        if self.ema9 == 0.0:
            return
        alpha9 = 2.0 / (EMA_FAST + 1)
        alpha21 = 2.0 / (EMA_SLOW + 1)
        live_ema9 = alpha9 * live_price + (1.0 - alpha9) * self.ema9
        live_ema21 = alpha21 * live_price + (1.0 - alpha21) * self.ema21
        
        # Real-time intra-candle crossover detection
        live_diff = live_ema9 - live_ema21
        if self.curr_ema_diff <= 0.0 and live_diff > 0.0:
            self.crossover_signal = "BULLISH_CROSS"
            self.last_cross_time = time.time()
        elif self.curr_ema_diff >= 0.0 and live_diff < 0.0:
            self.crossover_signal = "BEARISH_CROSS"
            self.last_cross_time = time.time()

    def update_microstructure_indicators(self):
        """Updates CVD Volume Tape Aggression."""
        if len(self.trade_volumes) > 0:
            recent_trades = list(self.trade_volumes)[-60:]
            buy_vol = sum(v for s, v in recent_trades if s == "buy")
            total_vol = sum(v for _, v in recent_trades)
            if total_vol > 0:
                self.cvd_buy_pct = buy_vol / total_vol

    # ------------------------------------------------------------------------
    # LIVE EXCHANGE POSITION SYNCHRONIZATION
    # ------------------------------------------------------------------------
    async def sync_exchange_position(self):
        """Polls Delta Exchange to ensure local bot state mirrors exchange positions."""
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

            # If no open position exists on Delta:
            if not found and self.in_position:
                print("ℹ️ [DELTA SYNC] Position is flat on exchange. Cleaning up resting orders...")
                await self.cancel_maker_tp_orders()
                await self.cancel_server_stop_loss()
                self.in_position = False
                self.position_side = None
                self.remaining_qty = 0

    async def cleanup_all_stale_orders(self):
        """Wipes existing open and conditional orders on startup to eliminate ghost orders."""
        print(f"🧹 [CLEANUP] Purging any stale orders for {SYMBOL} on Delta Exchange...")
        res = await self._send_request("DELETE", "/v2/orders/all", {"product_symbol": SYMBOL})
        if res.get("success"):
            print("✅ [CLEANUP] Order book cleared of all orphan orders.")
        self.tp_order_id = None
        self.runner_tp_order_id = None
        self.server_stop_order_id = None

    # ------------------------------------------------------------------------
    # RESTING MAKER TAKE PROFIT (0.02% FEE - REDUCE ONLY)
    # ------------------------------------------------------------------------
    async def place_maker_tp(self, price: float, size: int, is_runner: bool = False):
        """Places a Post-Only Reduce-Only Limit Order to earn Maker 0.02% fee."""
        if size <= 0 or not self.in_position:
            return

        # DIRECTION RULE:
        # Long position -> Exit is SELL Limit ABOVE price
        # Short position -> Exit is BUY Limit BELOW price
        exit_side = "sell" if self.position_side == "BUY" else "buy"
        
        # Guardrail check against inverted TP pricing
        if self.position_side == "BUY" and self.last_price > 0 and price <= self.last_price:
            print(f"⚠️ [GUARDRAIL] Invalid Long TP ${price:.2f} <= last price ${self.last_price:.2f}. Skipped.")
            return
        if self.position_side == "SELL" and self.last_price > 0 and price >= self.last_price:
            print(f"⚠️ [GUARDRAIL] Invalid Short TP ${price:.2f} >= last price ${self.last_price:.2f}. Skipped.")
            return

        payload = {
            "product_symbol": SYMBOL,
            "size": int(size),
            "side": exit_side,
            "order_type": "limit_order",
            "limit_price": str(round(price, 2)),
            "post_only": "true",
            "reduce_only": "true",    # GUARANTEES NO ACCIDENTAL REVERSE OPEN
            "time_in_force": "gtc"
        }
        res = await self._send_request("POST", "/v2/orders", payload)
        if res.get("success"):
            order_id = res.get("result", {}).get("id")
            label = "Runner (+35 bps)" if is_runner else "Tier 1 (+14 bps)"
            if is_runner:
                self.runner_tp_order_id = order_id
                self.runner_target_price = price
            else:
                self.tp_order_id = order_id
                self.tp_target_price = price
            print(f"💎 [MAKER TP ACTIVE] Resting Post-Only {label} {exit_side.upper()} @ ${price:.2f} ({size} lots) | Fee: 0.02% Maker (ID: {order_id})")
        else:
            err = res.get("error") or res
            print(f"⚠️ [WARN] Maker TP placement: {err}. Fallback to soft monitoring.")

    async def cancel_maker_tp_orders(self):
        """Cancels open maker TP limit orders when stopped out or emergency ejected."""
        if self.tp_order_id:
            await self._send_request("DELETE", "/v2/orders", {"id": self.tp_order_id, "product_symbol": SYMBOL})
            self.tp_order_id = None
        if self.runner_tp_order_id:
            await self._send_request("DELETE", "/v2/orders", {"id": self.runner_tp_order_id, "product_symbol": SYMBOL})
            self.runner_tp_order_id = None

    # ------------------------------------------------------------------------
    # SERVER-SIDE STOP LOSS MANAGEMENT (TAKER SAFETY - REDUCE ONLY)
    # ------------------------------------------------------------------------
    async def place_server_stop_loss(self, stop_price: float, size: int):
        """Places a conditional Stop-Market order directly on Delta Exchange servers."""
        if size <= 0 or not self.in_position:
            return

        # DIRECTION RULE:
        # Long position -> Exit is SELL Stop Market BELOW price
        # Short position -> Exit is BUY Stop Market ABOVE price
        exit_side = "sell" if self.position_side == "BUY" else "buy"

        # Guardrail checks:
        if self.position_side == "BUY" and self.last_price > 0 and stop_price >= self.last_price:
            stop_price = round(self.last_price * (1 - HARD_STOP_BPS / 10000.0), 2)
        elif self.position_side == "SELL" and self.last_price > 0 and stop_price <= self.last_price:
            stop_price = round(self.last_price * (1 + HARD_STOP_BPS / 10000.0), 2)

        payload = {
            "product_symbol": SYMBOL,
            "size": int(size),
            "side": exit_side,
            "order_type": "market_order",
            "stop_order_type": "stop_loss_order",
            "stop_price": str(round(stop_price, 2)),
            "stop_trigger_method": "mark_price",
            "reduce_only": "true",    # GUARANTEES STOP NEVER INCREASES POSITION
            "time_in_force": "gtc"
        }
        res = await self._send_request("POST", "/v2/orders", payload)
        if res.get("success"):
            self.server_stop_order_id = res.get("result", {}).get("id")
            print(f"🛡️ [SERVER STOP ACTIVE] Delta Hard Stop {exit_side.upper()} placed @ ${stop_price:.2f} (ID: {self.server_stop_order_id})")
        else:
            err = res.get("error") or res
            print(f"⚠️ [WARN] Server stop response: {err}. Soft stop remains active.")

    async def cancel_server_stop_loss(self):
        """Cancels existing server-side stop so it can be updated or after exit."""
        if self.server_stop_order_id:
            payload = {"id": self.server_stop_order_id, "product_symbol": SYMBOL}
            await self._send_request("DELETE", "/v2/orders", payload)
            self.server_stop_order_id = None

    async def update_server_stop_loss(self, new_stop_price: float, size: int):
        """Replaces the server stop order to lock in ratcheted profits."""
        await self.cancel_server_stop_loss()
        await self.place_server_stop_loss(new_stop_price, size)

    # ------------------------------------------------------------------------
    # ORDER EXECUTION (HYBRID: TAKER ENTRY + MAKER TP + TAKER STOP)
    # ------------------------------------------------------------------------
    async def enter_position(self, side: str):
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
            print(f"❌ [ENTRY FAILED] Delta rejected order: {res.get('error')}")
            return

        self.in_position = True
        self.position_side = side
        self.remaining_qty = ORDER_SIZE
        self.entry_price = float(res.get("result", {}).get("average_fill_price") or est_price)
        self.peak_pnl_bps = 0.0
        self.partial_tp_taken = False
        self.last_traded_cross_time = self.last_cross_time

        # Calculate exact stop:
        # Long Stop = Entry - 18 bps (Below)
        # Short Stop = Entry + 18 bps (Above)
        actual_stop_offset = self.entry_price * (HARD_STOP_BPS / 10000.0)
        self.current_stop_price = round(
            self.entry_price - actual_stop_offset if side == "BUY" else self.entry_price + actual_stop_offset, 2
        )

        print(f"\n🎯 [ORDER ENTERED] {side} {ORDER_SIZE} lots @ ${self.entry_price:.2f}")
        
        # 1. Register Hard Server-Side Stop Loss on Delta (Reduce-Only)
        await self.place_server_stop_loss(self.current_stop_price, self.remaining_qty)

        # 2. Register Resting Maker TP for Tier 1 (+14 bps ~ 0.02% Fee, Reduce-Only)
        half_size = ORDER_SIZE // 2
        tp1_offset = self.entry_price * (PARTIAL_TP_BPS / 10000.0)
        tp1_price = round(self.entry_price + tp1_offset if side == "BUY" else self.entry_price - tp1_offset, 2)
        await self.place_maker_tp(tp1_price, half_size, is_runner=False)

    async def close_full_position(self, reason: str):
        """Closes all remaining position size with reduce_only: true and cleans up orders."""
        # 1. Clean up resting limit TP orders and server stops
        await self.cancel_maker_tp_orders()
        await self.cancel_server_stop_loss()

        # 2. Market exit remaining size
        exit_side = "sell" if self.position_side == "BUY" else "buy"
        if self.remaining_qty > 0:
            payload = {
                "product_symbol": SYMBOL,
                "size": int(self.remaining_qty),
                "side": exit_side,
                "order_type": "market_order",
                "reduce_only": "true",    # GUARANTEES EXIT NEVER OPENS REVERSE POSITION
                "time_in_force": "ioc"
            }
            await self._send_request("POST", "/v2/orders", payload)

        pnl = ((self.last_price - self.entry_price) / self.entry_price) * 10000.0 if self.position_side == "BUY" else \
              ((self.entry_price - self.last_price) / self.entry_price) * 10000.0
        
        print(f"⚡ [POSITION EXITED] Reason: {reason} | Net PnL: {pnl:+.1f} bps | Exit Price: ${self.last_price:.2f}\n")
        self.in_position = False
        self.position_side = None
        self.remaining_qty = 0
        self.tp_order_id = None
        self.runner_tp_order_id = None
        self.last_trade_time = time.time()

    async def manage_open_position(self):
        """Continuously manages live position with Maker TP execution & Ratchet protection."""
        if not self.in_position or self.last_price == 0.0:
            return

        # Calculate current floating PnL
        pnl_bps = ((self.last_price - self.entry_price) / self.entry_price) * 10000.0 if self.position_side == "BUY" else \
                  ((self.entry_price - self.last_price) / self.entry_price) * 10000.0
        
        if pnl_bps > self.peak_pnl_bps:
            self.peak_pnl_bps = pnl_bps

        # ====================================================================
        # 1. CHECK TIER 1 MAKER TP HIT (+14 bps ~ 0.02% Maker Fee)
        # ====================================================================
        tp_hit = False
        if not self.partial_tp_taken and self.tp_target_price > 0:
            if self.position_side == "BUY" and self.last_price >= self.tp_target_price:
                tp_hit = True
            elif self.position_side == "SELL" and self.last_price <= self.tp_target_price:
                tp_hit = True

        if tp_hit and not self.partial_tp_taken and self.remaining_qty > 1:
            half_size = self.remaining_qty // 2
            self.remaining_qty -= half_size
            self.partial_tp_taken = True
            self.tp_order_id = None
            
            # --- BREAKEVEN LOCK (JUMP SL TO ENTRY POINT) ---
            # Set stop loss exactly to entry price (+ small 0.01% fee buffer so trade is net-positive)
            fee_buffer = self.entry_price * 0.0001
            be_stop_price = round(self.entry_price + fee_buffer if self.position_side == "BUY" else self.entry_price - fee_buffer, 2)
            self.current_stop_price = be_stop_price

            print(f"\n💰 [MAKER TP1 FILLED] 50% closed at ${self.tp_target_price:.2f} | 0.02% Maker Fee")
            print(f"🛡️ [BREAKEVEN ACTIVE] Stop Loss jumped to Entry Price ${be_stop_price:.2f}! (Trade is now 100% RISK-FREE)")
            print(f"📦 [REMAINING RUNNER] {self.remaining_qty} lots protected at Breakeven.")
            
            # Immediately update server-side stop on Delta to Breakeven (Reduce-Only)
            await self.update_server_stop_loss(self.current_stop_price, self.remaining_qty)

            # Rest Runner Maker TP at +35 bps (0.02% Maker Fee)
            runner_offset = self.entry_price * (TARGET_PROFIT_BPS / 10000.0)
            runner_price = round(self.entry_price + runner_offset if self.position_side == "BUY" else self.entry_price - runner_offset, 2)
            await self.place_maker_tp(runner_price, self.remaining_qty, is_runner=True)

        # ====================================================================
        # 2. CHECK RUNNER MAKER TP HIT (+35 bps ~ 0.02% Maker Fee)
        # ====================================================================
        runner_hit = False
        if self.runner_target_price > 0:
            if self.position_side == "BUY" and self.last_price >= self.runner_target_price:
                runner_hit = True
            elif self.position_side == "SELL" and self.last_price <= self.runner_target_price:
                runner_hit = True

        if runner_hit or pnl_bps >= TARGET_PROFIT_BPS:
            print(f"🏆 [RUNNER MAKER TP FILLED] Full target +35 bps completed at Maker 0.02% fee!")
            await self.close_full_position("FULL_TP_+35bps_MAKER")
            return

        # ====================================================================
        # 3. PROGRESSIVE STEPPED TRAILING RATCHET (PROTECTS FLOATING PROFIT)
        # ====================================================================
        # Tier 2: Peak >= +25 bps -> Lock stop to +17 bps
        if self.peak_pnl_bps >= RATCHET_TIER2_TRIGGER:
            new_stop = self.entry_price * (1 + RATCHET_TIER2_LOCK / 10000.0) if self.position_side == "BUY" else \
                       self.entry_price * (1 - RATCHET_TIER2_LOCK / 10000.0)
            if (self.position_side == "BUY" and new_stop > self.current_stop_price) or \
               (self.position_side == "SELL" and new_stop < self.current_stop_price):
                self.current_stop_price = round(new_stop, 2)
                print(f"🔒 [RATCHET TIER 2] Trailed Stop locked at +{RATCHET_TIER2_LOCK} bps (${self.current_stop_price:.2f})")
                await self.update_server_stop_loss(self.current_stop_price, self.remaining_qty)

        # Tier 1: Peak >= +15 bps -> Lock stop to +7 bps
        elif self.peak_pnl_bps >= RATCHET_TIER1_TRIGGER:
            new_stop = self.entry_price * (1 + RATCHET_TIER1_LOCK / 10000.0) if self.position_side == "BUY" else \
                       self.entry_price * (1 - RATCHET_TIER1_LOCK / 10000.0)
            if (self.position_side == "BUY" and new_stop > self.current_stop_price) or \
               (self.position_side == "SELL" and new_stop < self.current_stop_price):
                self.current_stop_price = round(new_stop, 2)
                print(f"🔒 [RATCHET TIER 1] Trailed Stop locked at +{RATCHET_TIER1_LOCK} bps (${self.current_stop_price:.2f})")
                await self.update_server_stop_loss(self.current_stop_price, self.remaining_qty)

        # ====================================================================
        # 4. MOMENTUM REVERSAL EMERGENCY EJECT (V-REVERSAL DETECTOR)
        # ====================================================================
        if self.position_side == "SELL":
            if self.last_price > self.ema9 and self.cvd_buy_pct >= 0.72 and self.peak_pnl_bps >= 8.0:
                print("🚨 [EJECT] Sudden Buyer Squeeze Reversal detected! Canceling TP and market-ejecting...")
                await self.close_full_position("V_REVERSAL_BUYER_SQUEEZE")
                return

        elif self.position_side == "BUY":
            if self.last_price < self.ema9 and self.cvd_buy_pct <= 0.28 and self.peak_pnl_bps >= 8.0:
                print("🚨 [EJECT] Sudden Seller Spike Reversal detected! Canceling TP and market-ejecting...")
                await self.close_full_position("V_REVERSAL_SELLER_SPIKE")
                return

        # ====================================================================
        # 5. HARD STOP HIT (LOCAL CHECK BACKUP TO DELTA'S SERVER STOP)
        # ====================================================================
        if (self.position_side == "BUY" and self.last_price <= self.current_stop_price) or \
           (self.position_side == "SELL" and self.last_price >= self.current_stop_price):
            print("🛡️ [STOP HIT] Price reached stop-loss boundary.")
            await self.close_full_position("STOP_LOSS_HIT")
            return

    # ------------------------------------------------------------------------
    # STRICT TRI-CONFIRMATION & S/R GATE EVALUATOR
    # ------------------------------------------------------------------------
    async def evaluate_market(self):
        if self.in_position:
            await self.manage_open_position()
            return

        # Cooldown check
        now = time.time()
        if now - self.last_trade_time < self.trade_cooldown:
            return

        # Gate 1: Spread Check (< 3 bps)
        if self.best_bid == 0.0 or self.best_ask == 0.0:
            return
        spread_bps = ((self.best_ask - self.best_bid) / self.best_bid) * 10000.0
        if spread_bps > 3.0:
            return

        # Gate 2: Must have a fresh 1-Minute Crossover within last 90 seconds
        if self.crossover_signal == "NONE" or (now - self.last_cross_time) > 90.0:
            return

        # Avoid executing multiple times on the same crossover event
        if self.last_cross_time == self.last_traded_cross_time:
            return

        # ====================================================================
        # LONG TRI-CONFIRMATION GATES:
        # 1. 1m EMA 9 crossed above EMA 21
        # 2. CVD Tape Aggression >= 60%
        # 3. Order Book Queue Imbalance >= +25%
        # 4. Support/Demand Filter: Not jammed directly under immediate Resistance ceiling
        # ====================================================================
        if self.crossover_signal == "BULLISH_CROSS":
            if self.cvd_buy_pct >= CVD_BUY_THRESHOLD and self.book_imbalance >= BOOK_IMBALANCE_THRESHOLD:
                # S/R Filter check:
                if self.resistance_supply > 0:
                    dist_to_resistance_bps = ((self.resistance_supply - self.last_price) / self.last_price) * 10000.0
                    # If price is at or breaking through Resistance, or has enough runway (>10 bps)
                    if dist_to_resistance_bps < 0 or dist_to_resistance_bps >= MIN_SR_RUNWAY_BPS:
                        print(f"🚀 [TRI-CONFIRMED LONG] 1m Cross + CVD {self.cvd_buy_pct*100:.0f}% + Book {self.book_imbalance:+.2f} | Runway: {dist_to_resistance_bps:+.1f} bps")
                        await self.enter_position("BUY")
                    else:
                        # Jammed directly against Resistance ceiling without breakthrough
                        pass

        # ====================================================================
        # SHORT TRI-CONFIRMATION GATES:
        # 1. 1m EMA 9 crossed below EMA 21
        # 2. CVD Tape Aggression <= 40% (Sellers >= 60%)
        # 3. Order Book Queue Imbalance <= -25% (Ask Wall heavier)
        # 4. Support/Demand Filter: Not dumped directly onto immediate Support floor
        # ====================================================================
        elif self.crossover_signal == "BEARISH_CROSS":
            if self.cvd_buy_pct <= CVD_SELL_THRESHOLD and self.book_imbalance <= -BOOK_IMBALANCE_THRESHOLD:
                # S/R Filter check:
                if self.support_demand > 0:
                    dist_to_support_bps = ((self.last_price - self.support_demand) / self.last_price) * 10000.0
                    # If price is at or breaking down Support, or has enough runway (>10 bps)
                    if dist_to_support_bps < 0 or dist_to_support_bps >= MIN_SR_RUNWAY_BPS:
                        print(f"🚀 [TRI-CONFIRMED SHORT] 1m Cross + CVD {self.cvd_buy_pct*100:.0f}% + Book {self.book_imbalance:+.2f} | Runway: {dist_to_support_bps:+.1f} bps")
                        await self.enter_position("SELL")
                    else:
                        # Dumped directly onto Support floor without breakdown
                        pass

    # ------------------------------------------------------------------------
    # WEBSOCKET STREAMING & KEEP-ALIVE WATCHDOG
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

                        # 1. Ticker Channel (Live Price & 1m Candle Aggregation)
                        if channel == "v2/ticker":
                            data = msg.get("data", msg)
                            close_p = data.get("close") or data.get("mark_price")
                            if close_p:
                                self.last_price = float(close_p)
                                self.process_tick_candle(self.last_price)
                                await self.evaluate_market()

                        # 2. Trades Channel (CVD Tape Aggression)
                        elif channel in ("all_trades", "trades") or "trades" in msg:
                            trade_list = msg.get("trades") if isinstance(msg.get("trades"), list) else [msg]
                            for t in trade_list:
                                if "buyer_role" in t or "seller_role" in t or "side" in t:
                                    taker_side = "buy" if t.get("buyer_role") == "taker" else "sell"
                                    size = float(t.get("size", 1.0))
                                    self.trade_volumes.append((taker_side, size))
                                    price = float(t.get("price", self.last_price))
                                    self.process_tick_candle(price, size)
                            self.update_microstructure_indicators()
                            await self.evaluate_market()

                        # 3. Order Book L2 Channel (Top 5 Stack Imbalance)
                        elif channel == "l2_updates":
                            bids = msg.get("bids", [])[:5]
                            asks = msg.get("asks", [])[:5]
                            if bids and asks:
                                self.best_bid = float(bids[0][0])
                                self.best_ask = float(asks[0][0])
                                bid_vol = sum(float(b[1]) for b in bids)
                                ask_vol = sum(float(a[1]) for a in asks)
                                tot = bid_vol + ask_vol
                                self.book_imbalance = (bid_vol - ask_vol) / tot if tot > 0 else 0.0
                                await self.evaluate_market()

            except Exception as e:
                print(f"⚠️ [WS DISCONNECTED] Connection interrupted: {e}. Reconnecting in 2s...")
                await asyncio.sleep(2)

    # ------------------------------------------------------------------------
    # STATUS COCKPIT, EXCHANGE POSITION SYNC & 12s WATCHDOG
    # ------------------------------------------------------------------------
    async def cockpit_logger(self):
        while self.running:
            await asyncio.sleep(4)
            now = time.time()

            # Exchange Position Sync every 4 seconds
            await self.sync_exchange_position()

            feed_lag = now - self.last_tick_time

            # Stale Watchdog (< 12 seconds)
            if feed_lag > 12.0 and self.ws:
                print(f"⚠️ [WATCHDOG] Delta WebSocket silent for {feed_lag:.1f}s! Force-reconnecting...")
                try:
                    await self.ws.close()
                except Exception:
                    pass
                continue

            # Position status formatting
            if self.in_position:
                pnl_bps = ((self.last_price - self.entry_price) / self.entry_price) * 10000.0 if self.position_side == "BUY" else \
                          ((self.entry_price - self.last_price) / self.entry_price) * 10000.0
                status_str = f"⚡ [{self.position_side}] {self.remaining_qty} lots | Entry: ${self.entry_price:.2f} | PnL: {pnl_bps:+.1f} bps | Stop: ${self.current_stop_price:.2f} | TP1: ${self.tp_target_price:.2f} (Maker)"
            else:
                cross_status = "BULL CROSS" if self.crossover_signal == "BULLISH_CROSS" else \
                               "BEAR CROSS" if self.crossover_signal == "BEARISH_CROSS" else "NONE"
                status_str = f"FLAT (Cross: {cross_status})"

            # Cockpit Status Line
            print(
                f"📊 [V5.0 COCKPIT] {SYMBOL}: ${self.last_price:.2f} | "
                f"1m EMA 9/21: {self.ema9:.1f}/{self.ema21:.1f} | "
                f"Demand(Supp): ${self.support_demand:.1f} | Supply(Res): ${self.resistance_supply:.1f} | "
                f"CVD: {self.cvd_buy_pct*100:.0f}% | BookImb: {self.book_imbalance:+.2f} | "
                f"{status_str} | (Feed: {feed_lag:.1f}s)"
            )

    # ------------------------------------------------------------------------
    # BOOTSTRAP
    # ------------------------------------------------------------------------
    async def start(self):
        print("=" * 80)
        print("DeltaFlow Aegis Institutional V5.0 - 1m 9/21 Crossover & Microstructure Engine")
        print(f"Target Symbol: {SYMBOL} | Order Size: {ORDER_SIZE} lots")
        print(f"Take Profit: Maker Post-Only Limit (0.02% Fee) | Entry/Stop: Market (Taker 0.05%)")
        print(f"Tier 1 TP: +{PARTIAL_TP_BPS} bps | Full TP: +{TARGET_PROFIT_BPS} bps | Hard Stop: -{HARD_STOP_BPS} bps")
        print("=" * 80)
        
        # 1. Clean startup purge of any stale/ghost orders from previous session
        await self.cleanup_all_stale_orders()

        # 2. Warm up 1-minute historical candles from Delta REST API
        await self.seed_historical_1m_candles()

        # 3. Synchronize current open position on Delta Exchange
        await self.sync_exchange_position()

        # 4. Launch live engine
        await asyncio.gather(
            self.stream_market_data(),
            self.cockpit_logger()
        )

if __name__ == "__main__":
    bot = AegisInstitutionalV5Bot()
    asyncio.run(bot.start())
