import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { TiltCard } from '../ui/TiltCard';
import { MagneticButton } from '../ui/MagneticButton';

interface AboutPageProps {
  onJumpToStudio: () => void;
}

const MILESTONES = [
  {
    phase: '01',
    title: 'Calm Futurism Philosophy',
    detail:
      'Designed around deep obsidian contrast, calibrated luminance, and effortless typographic hierarchy inspired by Linear, Apple, and Anthropic.',
  },
  {
    phase: '02',
    title: 'Multi-Modal Unified Canvas',
    detail:
      'Instead of fragmented tabs, Dialogue, Image Diffusion, Code Synthesis, Research, Writing, and Assistant planning live inside one cohesive workspace.',
  },
  {
    phase: '03',
    title: 'Frontend-Native Architecture',
    detail:
      'Built 100% client-side with React 19, TypeScript, Tailwind CSS, Framer Motion, GSAP, and React Three Fiber with persistent localStorage state.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onJumpToStudio }) => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full glass-pill px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-2)]">
            <Compass className="h-3.5 w-3.5" />
            About Aether
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Crafting the Interface for{' '}
            <span className="animated-gradient-text">Next-Era Thought</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Aether is a showcase of modern AI interface design—where spatial 3D
            geometry, tactile micro-interactions, and responsive engineering
            converge to make complex intelligence feel serene and human.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <MagneticButton
              onClick={onJumpToStudio}
              className="gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-1)] to-[var(--accent-2)] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_var(--glow-primary)]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Experience the Studio</span>
            </MagneticButton>
          </div>
        </div>

        <div className="lg:col-span-5">
          <TiltCard className="p-6">
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Cpu className="h-4 w-4" />, label: 'Engine', val: 'React 19 + TS' },
                { icon: <Layers className="h-4 w-4" />, label: 'Motion', val: 'GSAP + Framer' },
                { icon: <Sparkles className="h-4 w-4" />, label: '3D Core', val: 'Three.js R3F' },
                { icon: <ShieldCheck className="h-4 w-4" />, label: 'Storage', val: '100% Local' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-4"
                >
                  <div className="flex items-center gap-2 text-xs text-[var(--accent-2)]">
                    {stat.icon}
                    <span>{stat.label}</span>
                  </div>
                  <p className="mt-2 font-display text-sm font-bold text-[var(--text-primary)]">
                    {stat.val}
                  </p>
                </div>
              ))}
            </div>
          </TiltCard>
        </div>
      </div>

      {/* Architectural Timeline */}
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {MILESTONES.map((item, idx) => (
          <motion.div
            key={item.phase}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
          >
            <TiltCard className="h-full p-6">
              <span className="font-mono text-xs font-semibold text-[var(--accent-2)]">
                PHASE {item.phase}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
