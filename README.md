# AETHER — Interactive 3D AI Workspace

An interactive 3D AI workspace interface built with **React 19**, **TypeScript**, **Three.js / React Three Fiber**, **Tailwind CSS v4**, **Framer Motion**, and **GSAP**.

## Features

- **3D Hero Scene** (`HeroScene.tsx`) powered by Three.js and React Three Fiber
- **Conversational AI Chat Interface** (`ChatInterface.tsx`, `MessageContent.tsx`)
- **AI Tools Hub** (`AIToolsSection.tsx`)
- **Multi-View Navigation** with Explore, Features, About pages and a Settings modal
- **Smooth Motion Choreography** built with Framer Motion and GSAP

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4
- **3D & Animation:** Three.js, React Three Fiber, Framer Motion, GSAP
- **Icons & Tooling:** Lucide React, Oxlint

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

## Project Structure

```text
src/
├── components/
│   ├── chat/       # ChatInterface, MessageContent
│   ├── hero/       # Hero section
│   ├── layout/     # Layout shell
│   ├── pages/      # About, Explore, Features, SettingsModal
│   ├── three/      # HeroScene (React Three Fiber)
│   ├── tools/      # AIToolsSection
│   └── ui/         # Shared UI primitives
├── data/
├── hooks/
├── types/
├── App.tsx
└── main.tsx
```

---

Built by [Vardhan Boddapati](https://github.com/boddapativardhanchowdary).
