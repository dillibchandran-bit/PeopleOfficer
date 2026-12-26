const ALLOWED_TAGS = new Set([
  'p',
  'br',
  'ul',
  'ol',
  'li',
  'h2',
  'h3',
  'h4',
  'strong',
  'b',
  'em',
  'i',
  'a',
  'hr',
  'blockquote',
]);

const VOID_TAGS = new Set(['br', 'hr']);

export function decodeHtmlEntities(input: string): string {
  if (!input) return '';
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&#x27;/gi, "'")
    .replace(/&#x2F;/gi, '/')
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&hellip;/gi, '…')
    .replace(/&#(\d+);/g, (_m, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) && code > 0 && code < 1114111 ? String.fromCodePoint(code) : '';
    });
}

export function escapeHtml(input: string): string {
  return String(input || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeExternalUrl(url: string | undefined | null): string {
  if (!url) return '';
  const trimmed = String(url).trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function cleanJobTitle(rawTitle: string): string {
  if (!rawTitle) return '';
  let title = decodeHtmlEntities(rawTitle)
    .replace(/<[^>]*>/g, ' ')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  // Strip noisy trailing ATS tags like "(Remote - US) - Apply Now"
  title = title.replace(/\s*[-|–—]\s*(apply now|click to apply|hiring immediately)$/i, '').trim();
  return title;
}

export function normalizeFingerprint(company: string, title: string, location: string): string {
  const norm = (val: string) =>
    val
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 64);
  return `${norm(company)}--${norm(title)}--${norm(location || 'us')}`;
}

export function stripHtmlToText(html: string): string {
  if (!html) return '';
  let text = String(html);
  // Decode double-escaped HTML from ATS feeds (e.g., Greenhouse returns &lt;div&gt;)
  if (/&lt;[a-z/]/i.test(text)) {
    text = decodeHtmlEntities(text);
  }
  text = text
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|tr|blockquote)>/gi, '\n')
    .replace(/<li[^>]*>/gi, '• ')
    .replace(/<[^>]+>/g, ' ');
  text = decodeHtmlEntities(text)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
  return text;
}

export function sanitizeJobHtml(rawHtml: string): string {
  if (!rawHtml) return '';
  let html = String(rawHtml);

  // Decode escaped HTML tags returned by Greenhouse/Lever APIs
  if (/&lt;\/?(p|div|ul|ol|li|h[1-6]|br|strong|em|b|i|a)\b/i.test(html)) {
    html = decodeHtmlEntities(html);
  }

  // Strip dangerous blocks completely
  html = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/<object[\s\S]*?<\/object>/gi, '')
    .replace(/<embed[\s\S]*?>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<form[\s\S]*?<\/form>/gi, '')
    .replace(/<button[\s\S]*?<\/button>/gi, '')
    .replace(/<input[^>]*>/gi, '')
    .replace(/<img[^>]*>/gi, '');

  // Promote h1 to h2 and divs to paragraphs
  html = html
    .replace(/<h1(\s[^>]*)?>/gi, '<h2>')
    .replace(/<\/h1>/gi, '</h2>')
    .replace(/<div(\s[^>]*)?>/gi, '<p>')
    .replace(/<\/div>/gi, '</p>');

  // Allowlist tags & strip all unsafe attributes (keep only validated http(s) href on <a>)
  html = html.replace(/<\/?([a-zA-Z0-9]+)(\s[^>]*)?>/g, (full, tagName, attrs = '') => {
    const tag = String(tagName).toLowerCase();
    const isClosing = full.startsWith('</');
    if (!ALLOWED_TAGS.has(tag)) return '';
    if (isClosing) {
      return VOID_TAGS.has(tag) ? '' : `</${tag}>`;
    }
    if (VOID_TAGS.has(tag)) return `<${tag}>`;
    if (tag === 'a') {
      const hrefMatch = String(attrs).match(/href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const rawHref = hrefMatch ? hrefMatch[1] || hrefMatch[2] || hrefMatch[3] || '' : '';
      const safeHref = sanitizeExternalUrl(decodeHtmlEntities(rawHref));
      if (!safeHref) return '';
      return `<a href="${escapeHtml(safeHref)}" target="_blank" rel="noopener noreferrer">`;
    }
    return `<${tag}>`;
  });

  // Clean empty paragraphs and excessive breaks
  html = html
    .replace(/<p>\s*<\/p>/gi, '')
    .replace(/(<br>\s*){3,}/gi, '<br><br>')
    .trim();

  return html;
}

export function buildCleanExcerpt(plainText: string, maxLength = 170): string {
  const cleaned = String(plainText || '')
    .replace(/•/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^(about the role|overview|job description|position summary|summary)[:\s-]*/i, '')
    .trim();
  if (cleaned.length <= maxLength) return cleaned;
  const sliced = cleaned.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

export function plainTextToSafeHtml(text: string): string {
  if (!text) return '';
  const blocks = String(text)
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);
  return blocks
    .map((block) => {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      const allBullets = lines.length > 0 && lines.every((l) => /^[•\-*]\s+/.test(l));
      if (allBullets) {
        const items = lines
          .map((l) => `<li>${escapeHtml(l.replace(/^[•\-*]\s+/, ''))}</li>`)
          .join('');
        return `<ul>${items}</ul>`;
      }
      return `<p>${lines.map((l) => escapeHtml(l)).join('<br>')}</p>`;
    })
    .join('');
}
