import React from 'react';
import { Sparkles } from 'lucide-react';
import type { NavView } from '../../types';

interface FooterProps {
  onNavigate: (view: NavView) => void;
  onOpenSettings: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenSettings,
}) => {
  return (
    <footer className="mt-auto border-t border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[var(--accent-2)]" />
          <span className="font-display font-semibold text-[var(--text-primary)]">
            AETHER AI Studio
          </span>
          <span>• Frontend Interactive Prototype</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {(['home', 'explore', 'features', 'about'] as NavView[]).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => {
                onNavigate(v);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="capitalize transition-colors hover:text-[var(--text-primary)]"
            >
              {v}
            </button>
          ))}
          <button
            type="button"
            onClick={onOpenSettings}
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            Settings
          </button>
        </div>
      </div>
    </footer>
  );
};
