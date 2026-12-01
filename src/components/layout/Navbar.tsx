import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Compass,
  Home,
  Info,
  Menu,
  Palette,
  Settings,
  Sparkles,
  User,
  X,
  Zap,
  MessageSquare,
} from 'lucide-react';
import type { NavView, ThemeId } from '../../types';
import { MagneticButton } from '../ui/MagneticButton';

interface NavbarProps {
  activeView: NavView;
  onNavigate: (view: NavView) => void;
  onOpenSettings: () => void;
  onJumpToChat: () => void;
  theme: ThemeId;
  onCycleTheme: () => void;
  conversationCount: number;
}

const NAV_ITEMS: Array<{ id: NavView; label: string; icon: React.ReactNode }> = [
  { id: 'home', label: 'Home', icon: <Home className="h-3.5 w-3.5" /> },
  { id: 'explore', label: 'Explore', icon: <Compass className="h-3.5 w-3.5" /> },
  { id: 'features', label: 'Features', icon: <Sparkles className="h-3.5 w-3.5" /> },
  { id: 'about', label: 'About', icon: <Info className="h-3.5 w-3.5" /> },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onNavigate,
  onOpenSettings,
  onJumpToChat,
  theme,
  onCycleTheme,
  conversationCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl glass-panel px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
      >
        {/* AI Brand Logo */}
        <button
          type="button"
          onClick={() => {
            onNavigate('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent-1)] to-[var(--accent-2)] p-[1px] shadow-[0_0_20px_var(--glow-primary)] transition-transform duration-300 group-hover:scale-105">
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-[var(--bg-primary)]">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2.5L20.5 7.4V16.6L12 21.5L3.5 16.6V7.4L12 2.5Z"
                  stroke="url(#aetherLogoGrad)"
                  strokeWidth="1.6"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="3.2"
                  fill="url(#aetherLogoGrad)"
                />
                <defs>
                  <linearGradient
                    id="aetherLogoGrad"
                    x1="3.5"
                    y1="2.5"
                    x2="20.5"
                    y2="21.5"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="var(--accent-2)" />
                    <stop offset="1" stopColor="var(--accent-1)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-base font-bold tracking-tight text-[var(--text-primary)]">
                AETHER
              </span>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--accent-2)]">
                4.2
              </span>
            </div>
            <p className="hidden text-[10px] tracking-wide text-[var(--text-muted)] sm:block">
              Neural Studio
            </p>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-1 rounded-xl bg-[var(--bg-glass)] p-1 md:flex border border-[var(--border-subtle)]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[var(--bg-glass-hover)] border border-[var(--border-subtle)] shadow-[0_0_16px_var(--glow-primary)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {item.icon}
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <MagneticButton
            onClick={onJumpToChat}
            aria-label="Open AI Chat Studio"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[var(--accent-1)] to-[var(--accent-2)] px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_0_20px_var(--glow-primary)] hover:brightness-110"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Launch Studio</span>
          </MagneticButton>

          <button
            type="button"
            onClick={onCycleTheme}
            title={`Switch theme (Current: ${theme})`}
            aria-label="Cycle visual theme"
            className="flex h-9 w-9 items-center justify-center rounded-xl glass-pill text-[var(--text-secondary)] transition-all hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]"
          >
            <Palette className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            title="Settings"
            aria-label="Open Settings"
            className="flex h-9 w-9 items-center justify-center rounded-xl glass-pill text-[var(--text-secondary)] transition-all hover:border-[var(--border-glow)] hover:text-[var(--text-primary)]"
          >
            <Settings className="h-4 w-4" />
          </button>

          {/* Profile Avatar & Popover */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((p) => !p)}
              aria-label="User profile menu"
              aria-expanded={profileOpen}
              className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[var(--accent-1)] via-[var(--accent-3)] to-[var(--accent-2)] p-[1.5px] transition-transform hover:scale-105"
            >
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[var(--bg-secondary)] text-xs font-bold text-[var(--text-primary)]">
                AX
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-primary)] bg-emerald-400" />
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 mt-3 w-64 rounded-2xl glass-panel p-4 shadow-2xl"
                >
                  <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] pb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[var(--accent-1)] to-[var(--accent-2)] text-sm font-bold text-white">
                      AX
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        Alex Mercer
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        Local Workspace • Pro UI
                      </p>
                    </div>
                  </div>

                  <div className="my-3 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-[var(--text-secondary)]">
                      <span className="flex items-center gap-1.5">
                        <Zap className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                        Saved Sessions
                      </span>
                      <span className="font-mono font-semibold text-[var(--text-primary)]">
                        {conversationCount}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[var(--text-secondary)]">
                      <span className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-[var(--accent-1)]" />
                        Mode
                      </span>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                        Frontend Local
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        onOpenSettings();
                      }}
                      className="flex-1 rounded-xl glass-pill py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-glass-hover)]"
                    >
                      Preferences
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        onJumpToChat();
                      }}
                      className="flex-1 rounded-xl bg-[var(--accent-1)]/20 border border-[var(--accent-1)]/40 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--accent-1)]/30"
                    >
                      Open Chat
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl glass-pill text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl glass-panel md:hidden"
          >
            <div className="flex flex-col gap-1 p-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--bg-glass-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onJumpToChat();
                }}
                className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-1)] to-[var(--accent-2)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <MessageSquare className="h-4 w-4" />
                Open AI Chat Studio
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
