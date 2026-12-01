import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Image as ImageIcon, Sparkles } from 'lucide-react';
import type { CitationItem, SimulatedImageResult } from '../../types';

interface MessageContentProps {
  content: string;
  isStreaming?: boolean;
  generatedImage?: SimulatedImageResult;
  citations?: CitationItem[];
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  // Split on inline code `...` and bold **...**
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-glass-hover)] px-1.5 py-0.5 font-mono text-[0.82em] text-[var(--accent-2)]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[var(--text-primary)]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('*') && token.endsWith('*')) {
      return (
        <em key={idx} className="italic text-[var(--text-secondary)]">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

const CodeBlock: React.FC<{ language: string; code: string }> = ({
  language,
  code,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#07090f] text-slate-200 shadow-inner">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[11px]">
        <span className="font-mono uppercase tracking-wider text-slate-400">
          {language || 'code'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1 rounded-md px-2 py-0.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
};

const ProceduralArtCard: React.FC<{ data: SimulatedImageResult }> = ({
  data,
}) => {
  const [c1, c2, c3] = data.palette;
  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-xl">
      <div
        className="relative flex h-56 w-full items-center justify-center overflow-hidden sm:h-64"
        style={{
          background: `radial-gradient(circle at 25% 25%, ${c1}88, transparent 55%), radial-gradient(circle at 80% 75%, ${c2}88, transparent 58%), linear-gradient(135deg, ${c3}, #040509)`,
        }}
      >
        {/* Procedural luminous orbital geometry */}
        <svg
          viewBox="0 0 400 240"
          className="h-full w-full opacity-90"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`grad-${data.seed}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={c1} stopOpacity="0.9" />
              <stop offset="100%" stopColor={c2} stopOpacity="0.85" />
            </linearGradient>
            <filter id={`glow-${data.seed}`}>
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <circle
            cx="200"
            cy="120"
            r="68"
            fill="none"
            stroke={`url(#grad-${data.seed})`}
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <circle
            cx="200"
            cy="120"
            r="42"
            fill={`url(#grad-${data.seed})`}
            fillOpacity="0.25"
            stroke="#ffffff"
            strokeOpacity="0.4"
            filter={`url(#glow-${data.seed})`}
          />
          <ellipse
            cx="200"
            cy="120"
            rx="118"
            ry="32"
            fill="none"
            stroke={c2}
            strokeOpacity="0.6"
            strokeWidth="1.2"
            transform="rotate(-18 200 120)"
          />
          <polygon
            points="200,52 248,148 152,148"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </svg>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-black/45 px-3 py-2 backdrop-blur-md border border-white/10">
          <div className="flex items-center gap-2 text-xs text-white">
            <ImageIcon className="h-3.5 w-3.5 text-cyan-300" />
            <span className="font-medium">{data.style}</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] text-slate-300">
            <span>{data.aspect}</span>
            <span>•</span>
            <span>Seed #{data.seed}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const MessageContent: React.FC<MessageContentProps> = ({
  content,
  isStreaming,
  generatedImage,
  citations,
}) => {
  // Split content into fenced code blocks vs regular markdown segments
  const segments = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
      {segments.map((segment, segIdx) => {
        if (segment.startsWith('```')) {
          const match = segment.match(/^```(\w*)\n?([\s\S]*?)```$/);
          const lang = match?.[1] ?? 'code';
          const code = match?.[2]?.trimEnd() ?? segment.replace(/```/g, '');
          return <CodeBlock key={segIdx} language={lang} code={code} />;
        }

        const lines = segment.split('\n');
        return (
          <div key={segIdx} className="space-y-2">
            {lines.map((line, lineIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return null;

              if (trimmed.startsWith('### ')) {
                return (
                  <h4
                    key={lineIdx}
                    className="pt-1.5 font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]"
                  >
                    {renderInlineFormatting(trimmed.slice(4))}
                  </h4>
                );
              }

              if (trimmed.startsWith('> ')) {
                return (
                  <blockquote
                    key={lineIdx}
                    className="rounded-r-xl border-l-2 border-[var(--accent-2)] bg-[var(--bg-glass)] px-3 py-2 text-xs text-[var(--text-secondary)]"
                  >
                    {renderInlineFormatting(trimmed.slice(2))}
                  </blockquote>
                );
              }

              if (trimmed.startsWith('- ') || /^\d+\.\s/.test(trimmed)) {
                return (
                  <div key={lineIdx} className="flex items-start gap-2 pl-1">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-2)]" />
                    <p>{renderInlineFormatting(trimmed.replace(/^(-\s|\d+\.\s)/, ''))}</p>
                  </div>
                );
              }

              return <p key={lineIdx}>{renderInlineFormatting(trimmed)}</p>;
            })}
          </div>
        );
      })}

      {isStreaming && (
        <span className="inline-block h-4 w-2 animate-pulse rounded-sm bg-[var(--accent-2)] align-middle" />
      )}

      {!isStreaming && generatedImage && (
        <ProceduralArtCard data={generatedImage} />
      )}

      {!isStreaming && citations && citations.length > 0 && (
        <div className="mt-3 space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            <Sparkles className="h-3 w-3 text-[var(--accent-2)]" />
            Simulated Grounded Sources
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {citations.map((cite, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-2.5 text-xs transition-colors hover:border-[var(--border-glow)]"
              >
                <div className="flex items-center justify-between gap-1 text-[10px] font-mono text-[var(--accent-2)]">
                  <span className="truncate">{cite.domain}</span>
                  <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                </div>
                <p className="mt-1 line-clamp-2 font-medium text-[var(--text-primary)]">
                  {cite.title}
                </p>
                <span className="mt-1 inline-block text-[10px] text-emerald-400">
                  {cite.relevance}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
