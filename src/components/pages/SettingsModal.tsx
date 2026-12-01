import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Cpu,
  Palette,
  RotateCcw,
  Sliders,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { AIModelId, AppSettings, ThemeId } from '../../types';
import { AI_MODELS, DEFAULT_SETTINGS, THEMES } from '../../data/mockData';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onClearHistory: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onClearHistory,
}) => {
  const [clearedNotice, setClearedNotice] = useState(false);

  const handleClear = () => {
    onClearHistory();
    setClearedNotice(true);
    window.setTimeout(() => setClearedNotice(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Workspace Settings"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl glass-panel p-6 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent-1)] to-[var(--accent-2)] text-white">
                  <Sliders className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Studio Preferences
                  </h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    Theme, motion, WebGL & local persistence
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close settings"
                className="flex h-8 w-8 items-center justify-center rounded-xl glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-6">
              {/* Theme Switcher */}
              <div>
                <label className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  <Palette className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                  Visual Theme
                </label>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {THEMES.map((t) => {
                    const active = settings.theme === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onUpdateSettings({ theme: t.id as ThemeId })}
                        className={`flex items-center justify-between rounded-2xl border p-3 text-left transition-all ${
                          active
                            ? 'border-[var(--border-glow)] bg-[var(--bg-glass-hover)] shadow-[0_0_20px_var(--glow-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-glass)] hover:border-[var(--border-glow)]'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold text-[var(--text-primary)]">
                            {t.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                            {t.tagline}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 pl-2">
                          {t.swatches.map((hex, i) => (
                            <span
                              key={i}
                              className="h-3.5 w-3.5 rounded-full border border-white/20"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Default Model */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  <Cpu className="h-3.5 w-3.5 text-[var(--accent-1)]" />
                  Default Simulated Model
                </label>
                <div className="grid gap-2 sm:grid-cols-3">
                  {AI_MODELS.map((m) => {
                    const active = settings.defaultModel === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() =>
                          onUpdateSettings({ defaultModel: m.id as AIModelId })
                        }
                        className={`rounded-xl border p-3 text-left transition-all ${
                          active
                            ? 'border-[var(--border-glow)] bg-[var(--bg-glass-hover)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-glass)]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[var(--text-primary)]">
                            {m.name}
                          </span>
                          {active && (
                            <Check className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                          )}
                        </div>
                        <p className="mt-1 text-[10px] text-[var(--text-muted)]">
                          {m.badge} • {m.latency}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Streaming & Particles */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Typing Stream Cadence
                  </span>
                  <div className="flex rounded-xl glass-pill p-1 text-xs">
                    {(['instant', 'balanced', 'cinematic'] as const).map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => onUpdateSettings({ streamSpeed: sp })}
                        className={`flex-1 rounded-lg py-1.5 capitalize transition-colors ${
                          settings.streamSpeed === sp
                            ? 'bg-[var(--bg-glass-hover)] font-semibold text-[var(--text-primary)]'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {sp}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Particle Field Density
                  </span>
                  <div className="flex rounded-xl glass-pill p-1 text-xs">
                    {(['low', 'medium', 'high'] as const).map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => onUpdateSettings({ particleDensity: d })}
                        className={`flex-1 rounded-lg py-1.5 capitalize transition-colors ${
                          settings.particleDensity === d
                            ? 'bg-[var(--bg-glass-hover)] font-semibold text-[var(--text-primary)]'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-2.5">
                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-4 py-3">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                      <Sparkles className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                      3D WebGL Neural Core
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Render interactive Three.js floating geometry in the Hero
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.enable3DScene}
                    onChange={(e) =>
                      onUpdateSettings({ enable3DScene: e.target.checked })
                    }
                    className="h-4 w-4 accent-[var(--accent-1)]"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-4 py-3">
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      Reduced Motion Accessibility
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Minimize particle drift and scroll choreography
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.reducedMotion}
                    onChange={(e) =>
                      onUpdateSettings({ reducedMotion: e.target.checked })
                    }
                    className="h-4 w-4 accent-[var(--accent-1)]"
                  />
                </label>
              </div>

              {/* Data & Reset */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>
                    {clearedNotice
                      ? 'Local Chat History Reset!'
                      : 'Reset Local Chat History'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onUpdateSettings(DEFAULT_SETTINGS)}
                  className="inline-flex items-center gap-1.5 rounded-xl glass-pill px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Restore Defaults</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
