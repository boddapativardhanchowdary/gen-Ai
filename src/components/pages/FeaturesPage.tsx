import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Eye,
  Gauge,
  Layers,
  Lock,
  Sparkles,
  Waves,
  Zap,
} from 'lucide-react';
import { TiltCard } from '../ui/TiltCard';

export const FeaturesPage: React.FC = () => {
  const [benchmarkMode, setBenchmarkMode] = useState<'speed' | 'reasoning'>('reasoning');

  const metrics =
    benchmarkMode === 'reasoning'
      ? [
          { label: 'Architectural Synthesis', value: 96 },
          { label: 'Code Precision Index', value: 94 },
          { label: 'Spatial Visual Coherence', value: 92 },
        ]
      : [
          { label: 'First-Token Render', value: 98 },
          { label: '120fps Motion Fluidity', value: 97 },
          { label: 'Local Storage Sync', value: 99 },
        ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-12 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full glass-pill px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-1)]">
          <Sparkles className="h-3.5 w-3.5" />
          Engineered for Craft
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Every Pixel <span className="animated-gradient-text">Calibrated</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Aether blends WebGL spatial depth, GSAP choreography, and Framer
          Motion spring physics into a zero-latency frontend AI environment.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid gap-5 md:grid-cols-12">
        {/* Large Feature Card 1 */}
        <div className="md:col-span-7">
          <TiltCard className="h-full p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent-1)] to-[var(--accent-2)] text-white">
                <Gauge className="h-5 w-5" />
              </div>
              <div className="flex rounded-xl glass-pill p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setBenchmarkMode('reasoning')}
                  className={`rounded-lg px-3 py-1 font-medium transition-colors ${
                    benchmarkMode === 'reasoning'
                      ? 'bg-[var(--bg-glass-hover)] text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Deep Reasoning
                </button>
                <button
                  type="button"
                  onClick={() => setBenchmarkMode('speed')}
                  className={`rounded-lg px-3 py-1 font-medium transition-colors ${
                    benchmarkMode === 'speed'
                      ? 'bg-[var(--bg-glass-hover)] text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Flash Latency
                </button>
              </div>
            </div>

            <h3 className="mt-5 font-display text-xl font-bold text-[var(--text-primary)]">
              Adaptive Dual-Core Telemetry
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Toggle between deep architectural synthesis and ultra-low-latency
              flash rendering profiles to inspect simulated UI telemetry.
            </p>

            <div className="mt-6 space-y-4">
              {metrics.map((m) => (
                <div key={m.label}>
                  <div className="mb-1.5 flex justify-between text-xs">
                    <span className="text-[var(--text-secondary)]">{m.label}</span>
                    <span className="font-mono font-semibold text-[var(--accent-2)]">
                      {m.value}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-glass)]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${m.value}%` }}
                      transition={{ duration: 0.65, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-[var(--accent-1)] to-[var(--accent-2)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </TiltCard>
        </div>

        {/* Feature Card 2 */}
        <div className="md:col-span-5">
          <TiltCard className="flex h-full flex-col justify-between p-6">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-3)]/20 border border-[var(--accent-3)]/40 text-[var(--accent-3)]">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-[var(--text-primary)]">
                3D Spatial WebGL Core
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Powered by Three.js and React Three Fiber with pointer-reactive
                exponential damping and automatic WebGL fallback protection.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-3">
                <p className="font-mono text-[var(--accent-2)]">DPR 1–1.75x</p>
                <p className="mt-1 text-[var(--text-muted)]">Retina crispness</p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-3">
                <p className="font-mono text-[var(--accent-1)]">280+ Nodes</p>
                <p className="mt-1 text-[var(--text-muted)]">Orbital starfield</p>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Bottom 4 Mini Bento Cards */}
        {[
          {
            icon: <Waves className="h-5 w-5 text-cyan-400" />,
            title: 'Voice Waveform UI',
            desc: 'Interactive audio bar visualizer with simulated speech-to-prompt transcription.',
          },
          {
            icon: <Layers className="h-5 w-5 text-indigo-400" />,
            title: '4 Curated Themes',
            desc: 'Switch seamlessly between Obsidian, Nebula, Aurora, and Solaris Frosted light mode.',
          },
          {
            icon: <Lock className="h-5 w-5 text-emerald-400" />,
            title: '100% Local-First',
            desc: 'Zero backend dependencies. Conversations and preferences persist securely in localStorage.',
          },
          {
            icon: <Zap className="h-5 w-5 text-amber-400" />,
            title: 'Magnetic Tactility',
            desc: 'Cursor spotlights, 3D tilt refraction, and spring-damped magnetic action buttons.',
          },
        ].map((card, i) => (
          <div key={i} className="md:col-span-3">
            <TiltCard className="h-full p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl glass-pill">
                {card.icon}
              </div>
              <h4 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
                {card.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {card.desc}
              </p>
            </TiltCard>
          </div>
        ))}
      </div>

      {/* Pipeline Strip */}
      <div className="mt-8 rounded-3xl glass-panel p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Cpu className="h-5 w-5 text-[var(--accent-2)]" />
            <div>
              <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                Hybrid Animation Architecture
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                GSAP ScrollTrigger timelines + Framer Motion layout transitions + Three.js shaders
              </p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-400">
            GPU Composited • Zero Layout Thrash
          </span>
        </div>
      </div>
    </div>
  );
};
