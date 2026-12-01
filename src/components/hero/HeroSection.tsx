import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Cpu,
  Mic,
  Paperclip,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import type {
  AIModelId,
  AIToolId,
  FileAttachment,
  ThemeId,
} from '../../types';
import {
  AI_MODELS,
  HERO_SUGGESTED_PROMPTS,
  VOICE_MOCK_TRANSCRIPTS,
} from '../../data/mockData';
import { MagneticButton } from '../ui/MagneticButton';

const HeroScene = lazy(() =>
  import('../three/HeroScene').then((mod) => ({ default: mod.HeroScene }))
);

interface HeroSectionProps {
  theme: ThemeId;
  enable3DScene: boolean;
  reducedMotion: boolean;
  selectedModel: AIModelId;
  onSelectModel: (model: AIModelId) => void;
  onSubmitPrompt: (
    prompt: string,
    toolMode?: AIToolId,
    attachments?: FileAttachment[]
  ) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  theme,
  enable3DScene,
  reducedMotion,
  selectedModel,
  onSelectModel,
  onSubmitPrompt,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [attachments, setAttachments] = useState<FileAttachment[]>([]);

  // GSAP kinetic entrance choreography
  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-float-chip', {
        y: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        stagger: 0.5,
        ease: 'sine.inOut',
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const next: FileAttachment[] = Array.from(files).map((f, idx) => ({
      id: `${Date.now()}-${idx}`,
      name: f.name,
      size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
      type: f.type.startsWith('image/')
        ? 'image'
        : f.name.endsWith('.ts') || f.name.endsWith('.tsx') || f.name.endsWith('.js')
        ? 'code'
        : 'document',
    }));
    setAttachments((prev) => [...prev, ...next]);
    e.target.value = '';
  };

  const handleVoiceSimulate = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }
    setIsRecording(true);
    window.setTimeout(() => {
      const sample =
        VOICE_MOCK_TRANSCRIPTS[
          Math.floor(Math.random() * VOICE_MOCK_TRANSCRIPTS.length)
        ];
      setPrompt(sample);
      setIsRecording(false);
    }, 1400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() && attachments.length === 0) return;
    onSubmitPrompt(
      prompt.trim() || 'Analyze attached context',
      'chat',
      attachments
    );
    setPrompt('');
    setAttachments([]);
  };

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 lg:pb-24 lg:pt-14"
    >
      {/* Ambient Dynamic Gradient Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[840px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle at 35% 40%, var(--accent-1), transparent 60%), radial-gradient(circle at 70% 60%, var(--accent-2), transparent 60%)',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
        {/* Left Column: Headline, Prompt Bar, Suggested Prompts */}
        <div className="relative z-10 lg:col-span-7">
          {/* Status Pill */}
          <div className="hero-reveal mb-6 inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-[var(--accent-2)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-2)]" />
            </span>
            <span>Aether Neural Interface • Spatial Workspace</span>
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-1)]" />
          </div>

          {/* Headline */}
          <h1 className="hero-reveal font-display text-4xl font-bold leading-[1.06] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[4.1rem]">
            Intelligence,{' '}
            <span className="animated-gradient-text block sm:inline">
              Sculpted in Light
            </span>
          </h1>

          <p className="hero-reveal mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Experience a calm, ultra-responsive AI studio uniting reasoning,
            visual synthesis, code architecture, and deep research inside a
            living 3D glass interface.
          </p>

          {/* Interactive Prompt Box */}
          <form
            onSubmit={handleSubmit}
            className="hero-reveal mt-8"
            aria-label="Hero AI prompt input"
          >
            <div
              className={`relative rounded-2xl glass-panel p-3 transition-all duration-300 ${
                isFocused
                  ? 'border-[var(--border-glow)] shadow-[0_0_40px_var(--glow-primary)]'
                  : 'shadow-[0_12px_40px_rgba(0,0,0,0.28)]'
              }`}
            >
              {/* Attached File Chips */}
              {attachments.length > 0 && (
                <div className="mb-2.5 flex flex-wrap gap-2 px-1">
                  {attachments.map((file) => (
                    <span
                      key={file.id}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                    >
                      <Paperclip className="h-3 w-3 text-[var(--accent-2)]" />
                      <span className="max-w-[140px] truncate">{file.name}</span>
                      <span className="text-[10px] text-[var(--text-muted)]">
                        {file.size}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setAttachments((prev) =>
                            prev.filter((item) => item.id !== file.id)
                          )
                        }
                        aria-label={`Remove ${file.name}`}
                        className="ml-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-start gap-3">
                <Wand2 className="mt-2.5 ml-1.5 hidden h-5 w-5 shrink-0 text-[var(--accent-2)] sm:block" />
                <textarea
                  rows={2}
                  value={prompt}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e);
                    }
                  }}
                  placeholder={
                    isRecording
                      ? 'Listening to voice waveform... (simulated)'
                      : 'Ask Aether to design, code, research, or imagine anything...'
                  }
                  className="w-full resize-none bg-transparent py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:text-base"
                />
              </div>

              {/* Bottom Controls Row */}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
                <div className="flex items-center gap-1.5">
                  {/* Model Selector Pills */}
                  <div className="flex items-center gap-1 rounded-xl bg-[var(--bg-glass)] p-1 border border-[var(--border-subtle)]">
                    <Cpu className="ml-1.5 h-3.5 w-3.5 text-[var(--accent-1)]" />
                    <select
                      aria-label="Select AI Model"
                      value={selectedModel}
                      onChange={(e) =>
                        onSelectModel(e.target.value as AIModelId)
                      }
                      className="cursor-pointer bg-transparent pr-2 text-xs font-medium text-[var(--text-primary)] focus:outline-none"
                    >
                      {AI_MODELS.map((m) => (
                        <option
                          key={m.id}
                          value={m.id}
                          className="bg-[#0b0d14] text-white"
                        >
                          {m.name} ({m.latency})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Simulated File Upload */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title="Attach files (simulated)"
                    aria-label="Attach files"
                    className="flex h-8 w-8 items-center justify-center rounded-xl glass-pill text-[var(--text-secondary)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]"
                  >
                    <Paperclip className="h-3.5 w-3.5" />
                  </button>

                  {/* Simulated Voice Input */}
                  <button
                    type="button"
                    onClick={handleVoiceSimulate}
                    title="Voice input (simulated)"
                    aria-label="Simulate voice input"
                    className={`flex h-8 items-center gap-1.5 rounded-xl px-2.5 text-xs font-medium transition-all ${
                      isRecording
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                        : 'glass-pill text-[var(--text-secondary)] hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Mic
                      className={`h-3.5 w-3.5 ${
                        isRecording ? 'animate-pulse' : ''
                      }`}
                    />
                    {isRecording && <span className="hidden sm:inline">Listening...</span>}
                  </button>
                </div>

                {/* Magnetic Send Button */}
                <MagneticButton
                  type="submit"
                  aria-label="Send prompt"
                  className="gap-1.5 rounded-xl bg-gradient-to-r from-[var(--accent-1)] to-[var(--accent-2)] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_var(--glow-primary)] hover:brightness-110"
                >
                  <span>Generate</span>
                  <ArrowUp className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </div>
          </form>

          {/* Suggested Prompts */}
          <div className="hero-reveal mt-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[var(--text-muted)]">
              Try asking:
            </span>
            {HERO_SUGGESTED_PROMPTS.map((item) => (
              <motion.button
                key={item.label}
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSubmitPrompt(item.prompt, item.toolMode)}
                className="rounded-full glass-pill px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive 3D Neural Core + Floating Badges */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto h-[340px] w-full max-w-[460px] sm:h-[420px] lg:h-[460px]">
            {/* Glowing backdrop ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-8 rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  'conic-gradient(from 90deg, var(--accent-1), var(--accent-2), var(--accent-3), var(--accent-1))',
              }}
            />

            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <div className="h-44 w-44 animate-pulse rounded-full bg-gradient-to-tr from-[var(--accent-1)]/30 to-[var(--accent-2)]/30 blur-xl" />
                </div>
              }
            >
              <HeroScene
                theme={theme}
                reducedMotion={reducedMotion}
                enabled={enable3DScene}
              />
            </Suspense>

            {/* Floating Glass Telemetry Cards */}
            <div className="hero-float-chip pointer-events-none absolute left-1 top-6 rounded-xl glass-panel px-3 py-2 shadow-lg sm:left-0">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-2)]">
                Neural Mesh
              </p>
              <p className="text-xs font-semibold text-[var(--text-primary)]">
                120 FPS WebGL
              </p>
            </div>

            <div className="hero-float-chip pointer-events-none absolute bottom-8 right-1 rounded-xl glass-panel px-3 py-2 shadow-lg sm:right-0">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-1)]">
                Context Window
              </p>
              <p className="text-xs font-semibold text-[var(--text-primary)]">
                Local-First Memory
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
