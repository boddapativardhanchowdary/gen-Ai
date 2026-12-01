import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type {
  AIModelId,
  AIToolId,
  AppSettings,
  ChatMessage,
  Conversation,
  FileAttachment,
  NavView,
  ThemeId,
} from './types';
import {
  DEFAULT_SETTINGS,
  INITIAL_CONVERSATIONS,
  THEMES,
  generateSimulatedResponse,
} from './data/mockData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { MouseSpotlight } from './components/ui/MouseSpotlight';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/hero/HeroSection';
import { ChatInterface } from './components/chat/ChatInterface';
import { AIToolsSection } from './components/tools/AIToolsSection';
import { ExplorePage } from './components/pages/ExplorePage';
import { FeaturesPage } from './components/pages/FeaturesPage';
import { AboutPage } from './components/pages/AboutPage';
import { SettingsModal } from './components/pages/SettingsModal';

function formatTimeNow(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function makeTitleFromPrompt(prompt: string): string {
  const cleaned = prompt.trim().replace(/\s+/g, ' ');
  if (!cleaned) return 'New Session';
  return cleaned.length > 36 ? `${cleaned.slice(0, 36)}...` : cleaned;
}

export function App() {
  const [settings, setSettings] = useLocalStorage<AppSettings>(
    'aether-settings-v1',
    DEFAULT_SETTINGS
  );
  const [conversations, setConversations] = useLocalStorage<Conversation[]>(
    'aether-conversations-v1',
    INITIAL_CONVERSATIONS
  );
  const [activeConversationId, setActiveConversationId] = useState<string>(
    () => conversations[0]?.id ?? INITIAL_CONVERSATIONS[0].id
  );
  const [activeView, setActiveView] = useState<NavView>('home');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const streamTimerRef = useRef<number | null>(null);
  const regenCountRef = useRef<number>(0);

  // Apply active theme attribute to <html>
  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
  }, [settings.theme]);

  // Clean up any active streaming timer on unmount
  useEffect(() => {
    return () => {
      if (streamTimerRef.current !== null) {
        window.clearInterval(streamTimerRef.current);
      }
    };
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<AppSettings>) => {
      setSettings((prev) => ({ ...prev, ...patch }));
    },
    [setSettings]
  );

  const cycleTheme = useCallback(() => {
    const order: ThemeId[] = THEMES.map((t) => t.id);
    const idx = order.indexOf(settings.theme);
    const next = order[(idx + 1) % order.length];
    updateSettings({ theme: next });
  }, [settings.theme, updateSettings]);

  const scrollToChatStudio = useCallback(() => {
    setActiveView('home');
    window.setTimeout(() => {
      const el = document.getElementById('ai-chat-studio');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 90);
  }, []);

  const streamResponseIntoMessage = useCallback(
    (
      convId: string,
      assistantMsgId: string,
      prompt: string,
      toolMode: AIToolId,
      model: AIModelId,
      attachments?: FileAttachment[],
      variantSeed = 0
    ) => {
      if (streamTimerRef.current !== null) {
        window.clearInterval(streamTimerRef.current);
      }

      setIsGenerating(true);
      const result = generateSimulatedResponse(
        prompt,
        toolMode,
        model,
        attachments,
        variantSeed
      );

      if (settings.streamSpeed === 'instant') {
        setConversations((prev) =>
          prev.map((c) =>
            c.id !== convId
              ? c
              : {
                  ...c,
                  updatedAt: 'Just now',
                  messages: c.messages.map((m) =>
                    m.id === assistantMsgId
                      ? {
                          ...m,
                          content: result.content,
                          generatedImage: result.generatedImage,
                          citations: result.citations,
                          isStreaming: false,
                        }
                      : m
                  ),
                }
          )
        );
        setIsGenerating(false);
        return;
      }

      const fullText = result.content;
      const chunkSize = settings.streamSpeed === 'balanced' ? 14 : 6;
      const intervalMs = settings.streamSpeed === 'balanced' ? 18 : 26;
      let cursor = 0;

      // Brief thinking shimmer before streaming begins
      window.setTimeout(() => {
        streamTimerRef.current = window.setInterval(() => {
          cursor = Math.min(fullText.length, cursor + chunkSize);
          const partial = fullText.slice(0, cursor);
          const done = cursor >= fullText.length;

          setConversations((prev) =>
            prev.map((c) =>
              c.id !== convId
                ? c
                : {
                    ...c,
                    updatedAt: 'Just now',
                    messages: c.messages.map((m) =>
                      m.id === assistantMsgId
                        ? {
                            ...m,
                            content: partial,
                            isStreaming: !done,
                            ...(done
                              ? {
                                  generatedImage: result.generatedImage,
                                  citations: result.citations,
                                }
                              : {}),
                          }
                        : m
                    ),
                  }
            )
          );

          if (done) {
            if (streamTimerRef.current !== null) {
              window.clearInterval(streamTimerRef.current);
              streamTimerRef.current = null;
            }
            setIsGenerating(false);
          }
        }, intervalMs);
      }, 360);
    },
    [setConversations, settings.streamSpeed]
  );

  const handleNewChat = useCallback(
    (toolMode: AIToolId = 'chat') => {
      const id = `conv-${Date.now()}`;
      const newConv: Conversation = {
        id,
        title: 'New Conversation',
        toolMode,
        model: settings.defaultModel,
        updatedAt: 'Just now',
        messages: [],
      };
      setConversations((prev) => [newConv, ...prev]);
      setActiveConversationId(id);
    },
    [setConversations, settings.defaultModel]
  );

  const handleDeleteConversation = useCallback(
    (id: string) => {
      setConversations((prev) => {
        const remaining = prev.filter((c) => c.id !== id);
        if (remaining.length === 0) return INITIAL_CONVERSATIONS;
        if (activeConversationId === id) {
          setActiveConversationId(remaining[0].id);
        }
        return remaining;
      });
    },
    [activeConversationId, setConversations]
  );

  const handleSendMessageInActive = useCallback(
    (prompt: string, toolMode: AIToolId, attachments?: FileAttachment[]) => {
      const targetId = activeConversationId;
      const userMsg: ChatMessage = {
        id: `msg-u-${Date.now()}`,
        role: 'user',
        content: prompt,
        timestamp: formatTimeNow(),
        toolMode,
        attachments,
      };
      const assistantId = `msg-a-${Date.now() + 1}`;
      const assistantPlaceholder: ChatMessage = {
        id: assistantId,
        role: 'assistant',
        content: '',
        timestamp: formatTimeNow(),
        toolMode,
        model: settings.defaultModel,
        isStreaming: true,
      };

      setConversations((prev) =>
        prev.map((c) =>
          c.id !== targetId
            ? c
            : {
                ...c,
                toolMode,
                title:
                  c.messages.length === 0
                    ? makeTitleFromPrompt(prompt)
                    : c.title,
                updatedAt: 'Just now',
                messages: [...c.messages, userMsg, assistantPlaceholder],
              }
        )
      );

      streamResponseIntoMessage(
        targetId,
        assistantId,
        prompt,
        toolMode,
        settings.defaultModel,
        attachments
      );
    },
    [
      activeConversationId,
      setConversations,
      settings.defaultModel,
      streamResponseIntoMessage,
    ]
  );

  const handleLaunchNewPromptSession = useCallback(
    (
      prompt: string,
      toolMode: AIToolId = 'chat',
      attachments?: FileAttachment[]
    ) => {
      const convId = `conv-${Date.now()}`;
      const userMsg: ChatMessage = {
        id: `msg-u-${Date.now()}`,
        role: 'user',
        content: prompt,
        timestamp: formatTimeNow(),
        toolMode,
        attachments,
      };
      const assistantId = `msg-a-${Date.now() + 1}`;
      const assistantPlaceholder: ChatMessage = {
        id: assistantId,
        role: 'assistant',
        content: '',
        timestamp: formatTimeNow(),
        toolMode,
        model: settings.defaultModel,
        isStreaming: true,
      };

      const newConv: Conversation = {
        id: convId,
        title: makeTitleFromPrompt(prompt),
        toolMode,
        model: settings.defaultModel,
        updatedAt: 'Just now',
        messages: [userMsg, assistantPlaceholder],
      };

      setConversations((prev) => [newConv, ...prev]);
      setActiveConversationId(convId);
      scrollToChatStudio();

      streamResponseIntoMessage(
        convId,
        assistantId,
        prompt,
        toolMode,
        settings.defaultModel,
        attachments
      );
    },
    [
      scrollToChatStudio,
      setConversations,
      settings.defaultModel,
      streamResponseIntoMessage,
    ]
  );

  const handleRegenerateMessage = useCallback(
    (convId: string, assistantMsgId: string) => {
      const conv = conversations.find((c) => c.id === convId);
      if (!conv) return;
      const idx = conv.messages.findIndex((m) => m.id === assistantMsgId);
      if (idx === -1) return;

      // Find preceding user message
      let userPrompt = 'Synthesize an alternative insight';
      let attachments: FileAttachment[] | undefined;
      for (let i = idx - 1; i >= 0; i--) {
        if (conv.messages[i].role === 'user') {
          userPrompt = conv.messages[i].content;
          attachments = conv.messages[i].attachments;
          break;
        }
      }

      regenCountRef.current += 1;

      setConversations((prev) =>
        prev.map((c) =>
          c.id !== convId
            ? c
            : {
                ...c,
                messages: c.messages.map((m) =>
                  m.id === assistantMsgId
                    ? {
                        ...m,
                        content: '',
                        generatedImage: undefined,
                        citations: undefined,
                        isStreaming: true,
                        timestamp: formatTimeNow(),
                      }
                    : m
                ),
              }
        )
      );

      streamResponseIntoMessage(
        convId,
        assistantMsgId,
        userPrompt,
        conv.toolMode,
        settings.defaultModel,
        attachments,
        regenCountRef.current
      );
    },
    [conversations, setConversations, settings.defaultModel, streamResponseIntoMessage]
  );

  const handleChangeChatToolMode = useCallback(
    (mode: AIToolId) => {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConversationId ? { ...c, toolMode: mode } : c
        )
      );
    },
    [activeConversationId, setConversations]
  );

  const handleClearHistory = useCallback(() => {
    setConversations(INITIAL_CONVERSATIONS);
    setActiveConversationId(INITIAL_CONVERSATIONS[0].id);
  }, [setConversations]);

  return (
    <div className="relative flex min-h-screen flex-col bg-neural-grid">
      {/* Ambient Particle Field & Mouse-Following Light */}
      <MouseSpotlight
        particleDensity={settings.particleDensity}
        reducedMotion={settings.reducedMotion}
      />

      {/* Persistent Glass Navbar */}
      <Navbar
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSettings={() => setSettingsOpen(true)}
        onJumpToChat={scrollToChatStudio}
        theme={settings.theme}
        onCycleTheme={cycleTheme}
        conversationCount={conversations.length}
      />

      {/* Smooth Animated Page Views */}
      <main className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          {activeView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <HeroSection
                theme={settings.theme}
                enable3DScene={settings.enable3DScene}
                reducedMotion={settings.reducedMotion}
                selectedModel={settings.defaultModel}
                onSelectModel={(model) => updateSettings({ defaultModel: model })}
                onSubmitPrompt={handleLaunchNewPromptSession}
              />

              <ChatInterface
                conversations={conversations}
                activeConversationId={activeConversationId}
                onSelectConversation={setActiveConversationId}
                onNewChat={handleNewChat}
                onDeleteConversation={handleDeleteConversation}
                onSendMessage={handleSendMessageInActive}
                onRegenerateMessage={handleRegenerateMessage}
                onChangeToolMode={handleChangeChatToolMode}
                selectedModel={settings.defaultModel}
                onSelectModel={(model) => updateSettings({ defaultModel: model })}
                isGenerating={isGenerating}
              />

              <AIToolsSection
                reducedMotion={settings.reducedMotion}
                onLaunchTool={(toolId, samplePrompt) =>
                  handleLaunchNewPromptSession(samplePrompt, toolId)
                }
              />
            </motion.div>
          )}

          {activeView === 'explore' && (
            <motion.div
              key="explore"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <ExplorePage
                onLaunchPrompt={(prompt, toolMode) =>
                  handleLaunchNewPromptSession(prompt, toolMode)
                }
              />
            </motion.div>
          )}

          {activeView === 'features' && (
            <motion.div
              key="features"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <FeaturesPage />
            </motion.div>
          )}

          {activeView === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <AboutPage onJumpToStudio={scrollToChatStudio} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={setActiveView}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={updateSettings}
        onClearHistory={handleClearHistory}
      />
    </div>
  );
}

export default App;
