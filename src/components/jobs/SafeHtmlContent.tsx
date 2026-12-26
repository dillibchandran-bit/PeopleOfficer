import React, { useMemo } from 'react';
import { plainTextToSafeHtml, sanitizeExternalUrl, sanitizeJobHtml } from '../../utils/jobSanitizer';

interface SafeHtmlContentProps {
  html?: string;
  plainText?: string;
}

const ALLOWED_RENDER_TAGS = new Set([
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

function renderNode(node: Node, key: string): React.ReactNode {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return null;

  const el = node as Element;
  const tag = el.tagName.toLowerCase();
  const children = Array.from(el.childNodes).map((child, idx) =>
    renderNode(child, `${key}-${idx}`)
  );

  if (!ALLOWED_RENDER_TAGS.has(tag)) {
    return <React.Fragment key={key}>{children}</React.Fragment>;
  }

  switch (tag) {
    case 'br':
      return <br key={key} />;
    case 'hr':
      return <hr key={key} className="my-5 border-slate-200" />;
    case 'h2':
      return (
        <h2 key={key} className="font-display text-xl font-semibold text-slate-950 mt-6 mb-2.5">
          {children}
        </h2>
      );
    case 'h3':
      return (
        <h3 key={key} className="text-base font-semibold text-slate-950 mt-5 mb-2">
          {children}
        </h3>
      );
    case 'h4':
      return (
        <h4 key={key} className="text-sm font-semibold text-slate-900 mt-4 mb-1.5">
          {children}
        </h4>
      );
    case 'p':
      return (
        <p key={key} className="text-[15px] text-slate-700 leading-relaxed mb-3.5">
          {children}
        </p>
      );
    case 'ul':
      return (
        <ul key={key} className="list-disc pl-5 space-y-1.5 mb-4 text-[15px] text-slate-700 leading-relaxed">
          {children}
        </ul>
      );
    case 'ol':
      return (
        <ol key={key} className="list-decimal pl-5 space-y-1.5 mb-4 text-[15px] text-slate-700 leading-relaxed">
          {children}
        </ol>
      );
    case 'li':
      return <li key={key}>{children}</li>;
    case 'strong':
    case 'b':
      return (
        <strong key={key} className="font-semibold text-slate-900">
          {children}
        </strong>
      );
    case 'em':
    case 'i':
      return <em key={key}>{children}</em>;
    case 'blockquote':
      return (
        <blockquote key={key} className="my-4 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 italic">
          {children}
        </blockquote>
      );
    case 'a': {
      const safeHref = sanitizeExternalUrl(el.getAttribute('href'));
      if (!safeHref) return <React.Fragment key={key}>{children}</React.Fragment>;
      return (
        <a
          key={key}
          href={safeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-900 underline underline-offset-2 hover:text-blue-700"
        >
          {children}
        </a>
      );
    }
    default:
      return <React.Fragment key={key}>{children}</React.Fragment>;
  }
}

export const SafeHtmlContent: React.FC<SafeHtmlContentProps> = ({ html, plainText }) => {
  const nodes = useMemo(() => {
    const raw =
      html && html.trim().length > 0
        ? sanitizeJobHtml(html)
        : plainTextToSafeHtml(plainText || '');
    if (!raw || typeof DOMParser === 'undefined') return null;
    const doc = new DOMParser().parseFromString(`<div>${raw}</div>`, 'text/html');
    const wrapper = doc.body.firstElementChild;
    if (!wrapper) return null;
    return Array.from(wrapper.childNodes).map((child, idx) => renderNode(child, `n-${idx}`));
  }, [html, plainText]);

  if (!nodes) {
    return (
      <div className="space-y-3 text-[15px] text-slate-700 leading-relaxed whitespace-pre-line">
        {plainText || 'No description provided.'}
      </div>
    );
  }

  return <div className="max-w-[72ch]">{nodes}</div>;
};
