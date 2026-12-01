import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Filter, Sparkles } from 'lucide-react';
import type { AIToolId, ExplorePromptItem } from '../../types';
import { EXPLORE_PROMPTS } from '../../data/mockData';
import { TiltCard } from '../ui/TiltCard';
import { MagneticButton } from '../ui/MagneticButton';

interface ExplorePageProps {
  onLaunchPrompt: (prompt: string, toolMode: AIToolId) => void;
}

const CATEGORIES: Array<'All' | ExplorePromptItem['category']> = [
  'All',
  'Visuals',
  'Engineering',
  'Research',
  'Writing',
  'Reasoning',
];

export const ExplorePage: React.FC<ExplorePageProps> = ({ onLaunchPrompt }) => {
  const [selectedCat, setSelectedCat] =
    useState<(typeof CATEGORIES)[number]>('All');

  const items =
    selectedCat === 'All'
      ? EXPLORE_PROMPTS
      : EXPLORE_PROMPTS.filter((p) => p.category === selectedCat);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full glass-pill px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-2)]">
            <Compass className="h-3.5 w-3.5" />
            Explore Blueprints
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Curated <span className="animated-gradient-text">Neural Prompts</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
            Filter high-craft workflows across visual diffusion, TypeScript
            engineering, deep synthesis, and editorial direction.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl glass-pill p-1.5">
          <Filter className="mx-2 h-3.5 w-3.5 text-[var(--text-muted)]" />
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="exploreFilterPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-[var(--bg-glass-hover)] border border-[var(--border-glow)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      <motion.div
        layout
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
          >
            <TiltCard className="flex h-full flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[var(--accent-1)]/15 border border-[var(--accent-1)]/30 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-2)]">
                    {item.category}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    {item.complexity} • {item.previewTag}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>

                <p className="mt-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-3 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                  “{item.prompt}”
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
                <span className="flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                  <Sparkles className="h-3 w-3 text-[var(--accent-1)]" />
                  Ready to stream
                </span>

                <MagneticButton
                  onClick={() => onLaunchPrompt(item.prompt, item.toolMode)}
                  className="gap-1.5 rounded-xl bg-gradient-to-r from-[var(--accent-1)] to-[var(--accent-2)] px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  <span>Run in Studio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
