import React, { useEffect, useRef, useState } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';

interface ShareControlsProps {
  url: string;
  title: string;
  company: string;
  mode?: 'popover' | 'bar';
}

export const ShareControls: React.FC<ShareControlsProps> = ({
  url,
  title,
  company,
  mode = 'popover',
}) => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || mode !== 'popover') return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, mode]);

  const encodedUrl = encodeURIComponent(url);
  const shareText = `${title} at ${company}`;
  const encodedText = encodeURIComponent(shareText);
  const twitterText = encodeURIComponent(`${shareText} #HRJobs #HumanResources #PeopleOps`);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const links = [
    {
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      label: 'X / Twitter',
      href: `https://twitter.com/intent/tweet?text=${twitterText}&url=${encodedUrl}`,
    },
    {
      label: 'Reddit',
      href: `https://www.reddit.com/r/humanresources/submit?url=${encodedUrl}&title=${encodedText}`,
    },
    {
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${shareText} — ${url}`)}`,
    },
  ];

  if (mode === 'bar') {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 mr-1">Share role:</span>
        {links.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:text-slate-950 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {item.label}
          </a>
        ))}
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:text-slate-950 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" /> : <Link2 className="w-3.5 h-3.5" aria-hidden="true" />}
          <span>{copied ? 'Copied' : 'Copy Link'}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-label={`Share ${title} at ${company}`}
        className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-slate-200 bg-white text-slate-600 hover:text-slate-950 hover:border-slate-300 transition-colors cursor-pointer"
      >
        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      {open && (
        <div
          className="absolute right-0 top-10 z-30 w-44 bg-white border border-slate-200 rounded-lg shadow-lg p-1.5 space-y-0.5"
          role="menu"
          onClick={(e) => e.stopPropagation()}
        >
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950 rounded-md"
            >
              Share on {item.label}
            </a>
          ))}
          <button
            type="button"
            role="menuitem"
            onClick={handleCopy}
            className="w-full text-left flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950 rounded-md cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" /> : <Link2 className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>{copied ? 'Link Copied' : 'Copy Direct Link'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
