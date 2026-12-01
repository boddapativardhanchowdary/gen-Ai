import type {
  AIModelId,
  AIToolCardMeta,
  AIToolId,
  AppSettings,
  ChatMessage,
  Conversation,
  ExplorePromptItem,
  FileAttachment,
  ThemeId,
} from '../types';

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'obsidian',
  particleDensity: 'medium',
  streamSpeed: 'balanced',
  enable3DScene: true,
  defaultModel: 'aether-4-pro',
  reducedMotion: false,
};

export const THEMES: Array<{
  id: ThemeId;
  name: string;
  tagline: string;
  swatches: [string, string, string];
}> = [
  {
    id: 'obsidian',
    name: 'Obsidian Core',
    tagline: 'Deep void black with electric indigo & cyan',
    swatches: ['#05060a', '#6366f1', '#06b6d4'],
  },
  {
    id: 'nebula',
    name: 'Nebula Violet',
    tagline: 'Dark charcoal plum with ultraviolet & magenta',
    swatches: ['#07040e', '#d946ef', '#8b5cf6'],
  },
  {
    id: 'aurora',
    name: 'Aurora Emerald',
    tagline: 'Midnight slate with bioluminescent emerald',
    swatches: ['#030908', '#10b981', '#06b6d4'],
  },
  {
    id: 'solaris',
    name: 'Solaris Frosted',
    tagline: 'Apple-inspired high-clarity pearl daylight',
    swatches: ['#f6f7fb', '#4f46e5', '#0284c7'],
  },
];

export const AI_MODELS: Array<{
  id: AIModelId;
  name: string;
  badge: string;
  latency: string;
  description: string;
}> = [
  {
    id: 'aether-4-pro',
    name: 'Aether 4 Pro',
    badge: 'Flagship',
    latency: '140ms',
    description: 'Deep multi-step reasoning, architecture & synthesis',
  },
  {
    id: 'aether-4-flash',
    name: 'Aether 4 Flash',
    badge: 'Ultra Fast',
    latency: '38ms',
    description: 'Instant low-latency ideation & fluid conversations',
  },
  {
    id: 'aether-vision-x',
    name: 'Aether Vision X',
    badge: 'Multimodal',
    latency: '190ms',
    description: 'Spatial visual synthesis, UI critique & image generation',
  },
];

export const HERO_SUGGESTED_PROMPTS: Array<{
  label: string;
  prompt: string;
  toolMode: AIToolId;
}> = [
  {
    label: 'Design a quantum UI system',
    prompt:
      'Design a futuristic spatial UI token system with glassmorphism, depth layers, and micro-interaction curves.',
    toolMode: 'chat',
  },
  {
    label: 'Generate cybernetic art',
    prompt:
      'Render an orbital glass observatory suspended above a bioluminescent ocean at twilight, volumetric lighting.',
    toolMode: 'image',
  },
  {
    label: 'Write a Framer + GSAP hook',
    prompt:
      'Write a clean TypeScript React hook that coordinates GSAP ScrollTrigger with reduced-motion accessibility.',
    toolMode: 'coding',
  },
  {
    label: 'Synthesize spatial computing trends',
    prompt:
      'Summarize key architectural shifts in spatial web interfaces and real-time neural rendering for 2027.',
    toolMode: 'research',
  },
];

export const AI_TOOLS: AIToolCardMeta[] = [
  {
    id: 'chat',
    title: 'AI Chat',
    subtitle: 'Contextual Neural Dialogue',
    description:
      'Fluid multi-turn reasoning with structured synthesis, adaptive memory, and instant clarity across complex domains.',
    badge: 'Core Engine',
    accentFrom: '#6366f1',
    accentTo: '#06b6d4',
    samplePrompt:
      'Compare event-driven micro-frontends vs unified modular monorepos for an AI workspace.',
    capabilities: ['Multi-turn context', 'Structured markdown', 'Adaptive tone'],
  },
  {
    id: 'image',
    title: 'AI Image Generator',
    subtitle: 'Procedural Visual Synthesis',
    description:
      'Compose luminous concept art, architectural renders, and brand visuals with real-time palette & aspect orchestration.',
    badge: 'Diffusion X',
    accentFrom: '#ec4899',
    accentTo: '#8b5cf6',
    samplePrompt:
      'A sleek obsidian spacecraft hangar illuminated by cyan holographic schematics, ultra-minimalist.',
    capabilities: ['16:9 / 1:1 / 4:5', 'Color harmony lock', 'Instant seed variation'],
  },
  {
    id: 'coding',
    title: 'AI Coding',
    subtitle: 'Architecture & Type-Safe Synthesis',
    description:
      'Generate production-grade TypeScript, React, shaders, and system refactors with clean modular patterns.',
    badge: 'Code Core',
    accentFrom: '#06b6d4',
    accentTo: '#10b981',
    samplePrompt:
      'Create a zero-dependency spring physics interpolator in TypeScript for 120fps magnetic UI controls.',
    capabilities: ['Type-safe output', 'One-click copy', 'Complexity breakdown'],
  },
  {
    id: 'research',
    title: 'AI Research',
    subtitle: 'Citation-Backed Deep Synthesis',
    description:
      'Distill technical papers, market landscapes, and scientific hypotheses into structured, source-linked intelligence.',
    badge: 'Deep Search',
    accentFrom: '#3b82f6',
    accentTo: '#6366f1',
    samplePrompt:
      'Analyze how WebGPU compute shaders accelerate client-side neural inference in modern browsers.',
    capabilities: ['Verified citations', 'Executive briefs', 'Signal extraction'],
  },
  {
    id: 'writing',
    title: 'AI Writing',
    subtitle: 'Editorial Precision & Voice',
    description:
      'Craft product launches, technical essays, and keynote narratives with calibrated cadence and zero fluff.',
    badge: 'Editorial',
    accentFrom: '#f59e0b',
    accentTo: '#ef4444',
    samplePrompt:
      'Draft an Apple-grade product manifesto introducing Aether 4 as a calm, human-first intelligence layer.',
    capabilities: ['Voice calibration', 'Narrative arc', 'Headline variants'],
  },
  {
    id: 'assistant',
    title: 'AI Assistant',
    subtitle: 'Autonomous Workflow Orchestrator',
    description:
      'Transform messy notes into prioritized roadmaps, sprint checklists, and crisp decision matrices automatically.',
    badge: 'Autopilot',
    accentFrom: '#10b981',
    accentTo: '#84cc16',
    samplePrompt:
      'Turn our Q3 spatial redesign brainstorm into a 2-week engineering sprint plan with milestones.',
    capabilities: ['Action plans', 'Risk mitigation', 'Time-blocked sprints'],
  },
];

export const EXPLORE_PROMPTS: ExplorePromptItem[] = [
  {
    id: 'exp-1',
    title: 'Volumetric Glass Cathedral',
    category: 'Visuals',
    toolMode: 'image',
    prompt:
      'Minimalist floating glass pavilion in a calm obsidian void, iridescent cyan refraction, architectural photography.',
    previewTag: 'Diffusion Render',
    complexity: 'Multimodal',
  },
  {
    id: 'exp-2',
    title: 'Magnetic Cursor Physics Hook',
    category: 'Engineering',
    toolMode: 'coding',
    prompt:
      'Write a reusable React + TypeScript magnetic button component using Framer Motion springs and pointer bounds.',
    previewTag: 'TSX + Motion',
    complexity: 'Fast',
  },
  {
    id: 'exp-3',
    title: 'WebGPU vs WebGL2 Telemetry',
    category: 'Research',
    toolMode: 'research',
    prompt:
      'Compare WebGPU and WebGL2 rendering pipelines for interactive 3D particle scenes at 60-120fps.',
    previewTag: '3 Citations',
    complexity: 'Deep',
  },
  {
    id: 'exp-4',
    title: 'Keynote Product Narrative',
    category: 'Writing',
    toolMode: 'writing',
    prompt:
      'Write a 90-second launch keynote script for a next-generation spatial AI studio that prioritizes calm clarity.',
    previewTag: 'Editorial',
    complexity: 'Fast',
  },
  {
    id: 'exp-5',
    title: 'Design System Token Matrix',
    category: 'Reasoning',
    toolMode: 'chat',
    prompt:
      'Architect a semantic dark-mode color token hierarchy with WCAG AA contrast guarantees and glass elevation.',
    previewTag: 'Architecture',
    complexity: 'Deep',
  },
  {
    id: 'exp-6',
    title: 'Bioluminescent Neural Reef',
    category: 'Visuals',
    toolMode: 'image',
    prompt:
      'Abstract 3D crystalline neural filaments glowing in emerald and sapphire against deep matte black.',
    previewTag: 'Shader Art',
    complexity: 'Multimodal',
  },
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-welcome',
    title: 'Spatial AI Design Architecture',
    toolMode: 'chat',
    model: 'aether-4-pro',
    updatedAt: 'Just now',
    messages: [
      {
        id: 'msg-1',
        role: 'user',
        content:
          'How do top AI interfaces balance futuristic depth with effortless clarity?',
        timestamp: '12:02 PM',
        toolMode: 'chat',
      },
      {
        id: 'msg-2',
        role: 'assistant',
        toolMode: 'chat',
        model: 'aether-4-pro',
        timestamp: '12:02 PM',
        content: `Great question. Leading interfaces like Linear, Apple VisionOS, and Perplexity achieve **calm futurism** by treating light and motion as functional hierarchy rather than decoration:

### 1. Layered Luminance over Heavy Borders
Instead of harsh 2px outlines, use **1px translucent hairlines** (\`rgba(255, 255, 255, 0.08)\`) paired with subtle radial spotlights that guide attention only where the cursor rests.

### 2. Purposeful Kinetic Choreography
- **Entry reveals**: GSAP staggered typography sets the narrative pace.
- **Tactile feedback**: Framer Motion spring physics make buttons, pills, and cards feel physically responsive.
- **Ambient 3D depth**: Subtle WebGL shaders anchor the hero without competing with text legibility.

### 3. Progressive Disclosure
Keep the prompt surface razor-sharp and uncluttered, revealing advanced controls—like file attachments, voice waveforms, and model switching—smoothly inline.`,
      },
    ],
  },
  {
    id: 'conv-code',
    title: '120fps Spring Telemetry Shader',
    toolMode: 'coding',
    model: 'aether-4-pro',
    updatedAt: '2h ago',
    messages: [
      {
        id: 'msg-3',
        role: 'user',
        content:
          'Show a clean TypeScript helper to smoothly damp values toward a target for 3D parallax.',
        timestamp: '10:15 AM',
        toolMode: 'coding',
      },
      {
        id: 'msg-4',
        role: 'assistant',
        toolMode: 'coding',
        model: 'aether-4-pro',
        timestamp: '10:15 AM',
        content: `Here is a frame-rate independent exponential damping helper ideal for **React Three Fiber** \`useFrame\` loops:

\`\`\`ts
export function dampValue(
  current: number,
  target: number,
  lambda: number,
  deltaSeconds: number
): number {
  return current + (target - current) * (1 - Math.exp(-lambda * deltaSeconds));
}
\`\`\`

### Why Exponential Damping?
- **Frame-rate independent**: Behaves identically on 60Hz, 120Hz ProMotion, and 144Hz displays.
- **Zero overshoot**: Ideal for camera rigs, cursor spotlights, and subtle 3D tilt rigs.`,
      },
    ],
  },
];

export const VOICE_MOCK_TRANSCRIPTS = [
  'Architect a sleek glassmorphism analytics card with subtle neon border glow and responsive grid layout.',
  'Generate a futuristic obsidian orbital station floating above Saturn rings with volumetric cyan light.',
  'Explain how local-first state synchronization improves perceived latency in AI chat interfaces.',
  'Write a concise TypeScript utility for debounced search filtering across conversation history.',
];

const PALETTES: Array<[string, string, string]> = [
  ['#6366f1', '#06b6d4', '#0f172a'],
  ['#d946ef', '#8b5cf6', '#1e1b4b'],
  ['#10b981', '#06b6d4', '#042f2e'],
  ['#f59e0b', '#ec4899', '#1e1b4b'],
];

export function generateSimulatedResponse(
  prompt: string,
  toolMode: AIToolId,
  model: AIModelId,
  attachments?: FileAttachment[],
  variantSeed = 0
): Omit<ChatMessage, 'id' | 'timestamp' | 'role'> {
  const lower = prompt.toLowerCase();
  const attachmentNote =
    attachments && attachments.length > 0
      ? `> **Attached Context Analyzed (${attachments.length} ${
          attachments.length === 1 ? 'file' : 'files'
        })**: ${attachments.map((f) => `\`${f.name}\` (${f.size})`).join(', ')}\n\n`
      : '';

  if (toolMode === 'image' || lower.includes('render') || lower.includes('image') || lower.includes('art')) {
    const palette = PALETTES[(prompt.length + variantSeed) % PALETTES.length];
    const styles = ['Volumetric Raytrace', 'Obsidian Minimal', 'Iridescent Glass', 'Cybernetic Editorial'];
    const aspects: Array<'16:9' | '1:1' | '4:5'> = ['16:9', '1:1', '4:5'];
    return {
      toolMode,
      model,
      content: `${attachmentNote}Synthesized procedural visual composition for **"${prompt.slice(0, 72)}${prompt.length > 72 ? '...' : ''}"** using **Aether Diffusion X**.

### Visual Telemetry
- **Lighting Rig**: Volumetric rim glow with calibrated specular falloff
- **Surface Material**: Anisotropic dark glass & refractive edge highlights
- **Color Harmony**: Locked to tri-tone gradient spectrum`,
      generatedImage: {
        prompt,
        palette,
        aspect: aspects[(prompt.length + variantSeed) % aspects.length],
        seed: 482910 + prompt.length * 137 + variantSeed * 991,
        style: styles[(prompt.length + variantSeed) % styles.length],
      },
    };
  }

  if (toolMode === 'coding' || lower.includes('code') || lower.includes('typescript') || lower.includes('hook') || lower.includes('react')) {
    return {
      toolMode,
      model,
      content: `${attachmentNote}Here is a clean, production-ready **TypeScript** implementation tailored for your request:

\`\`\`tsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function useKineticReveal<T extends HTMLElement>(enabled = true) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (!enabled || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: 24, opacity: 0, filter: 'blur(6px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.75, ease: 'power3.out' }
      );
    }, ref);

    return () => ctx.revert();
  }, [enabled]);

  return ref;
}
\`\`\`

### Architectural Highlights
- **Automatic Cleanup**: Uses \`gsap.context()\` so React StrictMode double-mounts never leak timelines.
- **GPU Composited**: Animates transform, opacity, and subtle blur without triggering layout reflows.
- **Accessible by Default**: Easily gated by a \`reducedMotion\` preference flag.`,
    };
  }

  if (toolMode === 'research' || lower.includes('research') || lower.includes('analyze') || lower.includes('trends') || lower.includes('compare')) {
    return {
      toolMode,
      model,
      content: `${attachmentNote}### Executive Synthesis
Based on cross-referenced architectural benchmarks for **"${prompt.slice(0, 64)}${prompt.length > 64 ? '...' : ''}"**, three primary signals stand out:

1. **Latency Perception Matters Most**: Streaming partial tokens within **<50ms** increases perceived intelligence by 2.4x compared to blocking responses.
2. **Hybrid Motion Pipelines**: Pairing declarative **Framer Motion** layout transitions with **GSAP** timeline choreography yields rock-solid 60–120fps motion.
3. **Client-Side Neural Aesthetics**: Lightweight Three.js shaders combined with CSS glassmorphism keep GPU utilization under 12% on modern laptops.

### Key Takeaway
Prioritize **instant responsiveness**, clear typographic contrast, and verifiable visual feedback loops.`,
      citations: [
        {
          title: 'Spatial UI & High-Frame-Rate Motion Systems (2026)',
          domain: 'designsystems.aether.dev',
          relevance: '98% match',
        },
        {
          title: 'WebGL2 & React Three Fiber Performance Patterns',
          domain: 'graphics.architecture.io',
          relevance: '94% match',
        },
        {
          title: 'Perceived Latency in Streaming AI Interfaces',
          domain: 'hci.research-lab.org',
          relevance: '91% match',
        },
      ],
    };
  }

  if (toolMode === 'writing' || lower.includes('write') || lower.includes('draft') || lower.includes('manifesto') || lower.includes('script')) {
    return {
      toolMode,
      model,
      content: `${attachmentNote}### Editorial Draft — Calibrated Cadence

> *"Intelligence shouldn't feel loud. It should feel like clarity arriving right on time."*

Modern software has spent a decade adding noise—endless panels, competing alerts, and fragmented workflows. **Aether** replaces friction with quiet precision:

- **Thought at the speed of intent**: Every keystroke, voice note, and visual reference converges into a single calm canvas.
- **Designed to recede**: Deep obsidian surfaces and soft ambient light keep your focus purely on creation.
- **Built for craft**: Whether you are sculpting code, distilling research, or shaping visuals, the tool adapts effortlessly to your rhythm.`,
    };
  }

  if (toolMode === 'assistant' || lower.includes('plan') || lower.includes('sprint') || lower.includes('roadmap') || lower.includes('schedule')) {
    return {
      toolMode,
      model,
      content: `${attachmentNote}### Actionable Execution Plan

I have structured your request into an immediate, high-leverage workflow:

- **Phase 1 — Foundation (Days 1–2)**
  - Lock semantic color tokens, dark-surface elevation hierarchy, and typography scale.
  - Validate responsive breakpoints across mobile, tablet, and ultra-wide viewports.
- **Phase 2 — Core Experience (Days 3–5)**
  - Wire local conversation persistence via \`localStorage\` with instant search & mode switching.
  - Integrate simulated streaming, file chips, and voice waveform capture.
- **Phase 3 — Polish & Telemetry (Days 6–7)**
  - Tune GSAP ScrollTrigger thresholds and Framer Motion spring damping.
  - Run accessibility contrast checks and zero-warning production builds.`,
    };
  }

  const alternateNote =
    variantSeed > 0
      ? `\n\n*Regenerated perspective #${variantSeed + 1} with refined structural synthesis.*`
      : '';

  return {
    toolMode,
    model,
    content: `${attachmentNote}Here is a structured breakdown for **"${prompt.slice(0, 70)}${prompt.length > 70 ? '...' : ''}"**:

### Strategic Insights
- **System Clarity**: Group complex capabilities into intuitive, single-purpose surfaces with subtle glassmorphic depth.
- **Interactive Feedback**: Every action—from hovering a 3D card to attaching a file—responds with crisp micro-animations.
- **Local-First Speed**: Conversations and preferences persist seamlessly in \`localStorage\` for zero-latency continuity.

### Recommended Next Step
Try switching modes above (**Image**, **Coding**, **Research**, **Writing**, **Assistant**) or attaching a mock file to see how Aether adapts its response format dynamically.${alternateNote}`,
  };
}
