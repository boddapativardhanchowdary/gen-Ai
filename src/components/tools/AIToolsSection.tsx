import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Code2,
  Globe,
  Image as ImageIcon,
  Layers,
  MessageSquare,
  PenTool,
  Sparkles,
} from 'lucide-react';
import type { AIToolId } from '../../types';
import { AI_TOOLS } from '../../data/mockData';
import { TiltCard } from '../ui/TiltCard';
import { MagneticButton } from '../ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface AIToolsSectionProps {
  reducedMotion: boolean;
  onLaunchTool: (toolId: AIToolId, samplePrompt: string) => void;
}

const TOOL_ICONS: Record<AIToolId, React.ReactNode> = {
  chat: <MessageSquare className="h-5 w-5" />,
  image: <ImageIcon className="h-5 w-5" />,
  coding: <Code2 className="h-5 w-5" />,
  research: <Globe className="h-5 w-5" />,
  writing: <PenTool className="h-5 w-5" />,
  assistant: <Layers className="h-5 w-5" />,
};

const ToolMicroPreview: React.FC<{ id: AIToolId; from: string; to: string }> = ({
  id,
  from,
  to,
}) => {
  switch (id) {
    case 'chat':
      return (
        <div className="space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-2.5 text-[11px]">
          <div className="ml-auto w-3/4 rounded-lg bg-[var(--bg-glass-hover)] px-2 py-1 text-right text-[var(--text-secondary)]">
            Optimize spatial UI tokens?
          </div>
          <div
            className="w-5/6 rounded-lg px-2 py-1 text-white/90"
            style={{ background: `linear-gradient(120deg, ${from}33, ${to}22)` }}
          >
            Layered luminance + 1px hairlines active.
          </div>
        </div>
      );
    case 'image':
      return (
        <div
          className="relative flex h-16 items-end overflow-hidden rounded-xl border border-[var(--border-subtle)] p-2"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${from}80, transparent 60%), radial-gradient(circle at 80% 70%, ${to}80, transparent 60%), #070912`,
          }}
        >
          <span className="rounded-md bg-black/50 px-1.5 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
            4K Diffusion • Seed #842
          </span>
        </div>
      );
    case 'coding':
      return (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[#06080e] p-2.5 font-mono text-[10px] leading-relaxed text-slate-300">
          <div>
            <span className="text-indigo-400">const</span>{' '}
            <span className="text-cyan-300">damp</span> = (a, b, t) =&gt;
          </div>
          <div className="pl-2 text-emerald-300">
            a + (b - a) * (1 - Math.exp(-t));
          </div>
        </div>
      );
    case 'research':
      return (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-2.5 text-[11px]">
          <div>
            <p className="font-medium text-[var(--text-primary)]">3 Verified Sources</p>
            <p className="text-[10px] text-[var(--text-muted)]">98% confidence index</p>
          </div>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
            Grounded
          </span>
        </div>
      );
    case 'writing':
      return (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-2.5 text-[11px] italic text-[var(--text-secondary)]">
          “Intelligence shouldn’t feel loud. It should feel like clarity arriving
          right on time.”
        </div>
      );
    case 'assistant':
      return (
        <div className="space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-2.5 text-[10px]">
          <div className="flex justify-between text-[var(--text-secondary)]">
            <span>Sprint Orchestration</span>
            <span className="font-mono text-emerald-400">84%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full w-4/5 rounded-full"
              style={{ background: `linear-gradient(90deg, ${from}, ${to})` }}
            />
          </div>
        </div>
      );
  }
};

export const AIToolsSection: React.FC<AIToolsSectionProps> = ({
  reducedMotion,
  onLaunchTool,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.tool-card-item', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="ai-tools-suite"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full glass-pill px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-1)]">
            <Sparkles className="h-3 w-3" />
            Unified Intelligence Suite
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Six Specialized Neural Engines
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
            Hover to inspect real-time light refraction, or launch any modality
            directly inside the interactive Aether Chat Studio.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AI_TOOLS.map((tool) => (
          <div key={tool.id} className="tool-card-item">
            <TiltCard
              glowColor={`${tool.accentFrom}33`}
              className="flex h-full flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${tool.accentFrom}, ${tool.accentTo})`,
                      boxShadow: `0 8px 24px ${tool.accentFrom}44`,
                    }}
                  >
                    {TOOL_ICONS[tool.id]}
                  </div>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                    {tool.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                  {tool.title}
                </h3>
                <p className="text-xs font-medium text-[var(--accent-2)]">
                  {tool.subtitle}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {tool.description}
                </p>

                <div className="mt-4">
                  <ToolMicroPreview
                    id={tool.id}
                    from={tool.accentFrom}
                    to={tool.accentTo}
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tool.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="rounded-md bg-[var(--bg-glass)] px-2 py-0.5 text-[10px] text-[var(--text-muted)] border border-[var(--border-subtle)]"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[var(--border-subtle)]">
                <MagneticButton
                  onClick={() => onLaunchTool(tool.id, tool.samplePrompt)}
                  className="w-full justify-between rounded-xl glass-pill px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-glow)] hover:bg-[var(--bg-glass-hover)]"
                >
                  <span>Launch {tool.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-2)] transition-transform group-hover:translate-x-0.5" />
                </MagneticButton>
              </div>
            </TiltCard>
          </div>
        ))}
      </div>
    </section>
  );
};
