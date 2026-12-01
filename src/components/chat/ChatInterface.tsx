import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  Bot,
  Check,
  Code2,
  Copy,
  FileText,
  Globe,
  Image as ImageIcon,
  Layers,
  MessageSquare,
  Mic,
  MicOff,
  PanelLeft,
  Paperclip,
  PenTool,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type {
  AIModelId,
  AIToolId,
  ChatMessage,
  Conversation,
  FileAttachment,
} from '../../types';
import {
  AI_MODELS,
  AI_TOOLS,
  VOICE_MOCK_TRANSCRIPTS,
} from '../../data/mockData';
import { MessageContent } from './MessageContent';
import { MagneticButton } from '../ui/MagneticButton';

interface ChatInterfaceProps {
  conversations: Conversation[];
  activeConversationId: string;
  onSelectConversation: (id: string) => void;
  onNewChat: (toolMode?: AIToolId) => void;
  onDeleteConversation: (id: string) => void;
  onSendMessage: (
    prompt: string,
    toolMode: AIToolId,
    attachments?: FileAttachment[]
  ) => void;
  onRegenerateMessage: (conversationId: string, messageId: string) => void;
  onChangeToolMode: (mode: AIToolId) => void;
  selectedModel: AIModelId;
  onSelectModel: (model: AIModelId) => void;
  isGenerating: boolean;
}

const TOOL_ICON_MAP: Record<AIToolId, React.ReactNode> = {
  chat: <MessageSquare className="h-3.5 w-3.5" />,
  image: <ImageIcon className="h-3.5 w-3.5" />,
  coding: <Code2 className="h-3.5 w-3.5" />,
  research: <Globe className="h-3.5 w-3.5" />,
  writing: <PenTool className="h-3.5 w-3.5" />,
  assistant: <Layers className="h-3.5 w-3.5" />,
};

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
  onSendMessage,
  onRegenerateMessage,
  onChangeToolMode,
  selectedModel,
  onSelectModel,
  isGenerating,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState<FileAttachment[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeConversation = useMemo(
    () =>
      conversations.find((c) => c.id === activeConversationId) ??
      conversations[0],
    [conversations, activeConversationId]
  );

  const filteredConversations = useMemo(() => {
    if (!searchQuery.trim()) return conversations;
    const q = searchQuery.toLowerCase();
    return conversations.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.messages.some((m) => m.content.toLowerCase().includes(q))
    );
  }, [conversations, searchQuery]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [activeConversation?.messages.length, isGenerating]);

  const attachFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const mapped: FileAttachment[] = Array.from(fileList).map((f, idx) => ({
      id: `${Date.now()}-${idx}`,
      name: f.name,
      size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
      type: f.type.startsWith('image/')
        ? 'image'
        : f.name.endsWith('.ts') || f.name.endsWith('.tsx') || f.name.endsWith('.json')
        ? 'code'
        : 'document',
    }));
    setAttachments((prev) => [...prev, ...mapped]);
  };

  const handleSimulatedSampleUpload = () => {
    const samples: FileAttachment[] = [
      {
        id: `${Date.now()}-sample`,
        name: 'neural-ui-tokens.json',
        size: '14 KB',
        type: 'code',
      },
    ];
    setAttachments((prev) => [...prev, ...samples]);
  };

  const handleVoiceToggle = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }
    setIsRecording(true);
    window.setTimeout(() => {
      const next =
        VOICE_MOCK_TRANSCRIPTS[
          Math.floor(Math.random() * VOICE_MOCK_TRANSCRIPTS.length)
        ];
      setInput((prev) => (prev ? `${prev} ${next}` : next));
      setIsRecording(false);
    }, 1500);
  };

  const handleCopyResponse = async (msg: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && attachments.length === 0) || isGenerating) return;
    onSendMessage(
      input.trim() || 'Analyze attached files',
      activeConversation?.toolMode ?? 'chat',
      attachments
    );
    setInput('');
    setAttachments([]);
  };

  const currentToolMode = activeConversation?.toolMode ?? 'chat';

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* New Chat Button */}
      <div className="p-3">
        <button
          type="button"
          onClick={() => {
            onNewChat(currentToolMode);
            setMobileSidebarOpen(false);
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-1)] to-[var(--accent-2)] px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_var(--glow-primary)] transition-transform hover:brightness-110 active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          <span>New Conversation</span>
        </button>
      </div>

      {/* Search History */}
      <div className="px-3 pb-2">
        <div className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-2.5 py-1.5">
          <Search className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search local history..."
            aria-label="Search conversation history"
            className="w-full bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>
      </div>

      {/* Conversation List */}
      <div className="flex-1 space-y-1 overflow-y-auto px-2 py-2">
        <p className="px-2 pb-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          Saved Locally ({filteredConversations.length})
        </p>
        {filteredConversations.map((conv) => {
          const isActive = conv.id === activeConversation?.id;
          return (
            <div
              key={conv.id}
              className={`group relative flex items-center justify-between rounded-xl px-2.5 py-2 transition-all ${
                isActive
                  ? 'bg-[var(--bg-glass-hover)] border border-[var(--border-subtle)] text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-glass)] hover:text-[var(--text-primary)]'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  onSelectConversation(conv.id);
                  setMobileSidebarOpen(false);
                }}
                className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-glass)] text-[var(--accent-2)]">
                  {TOOL_ICON_MAP[conv.toolMode]}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium">{conv.title}</p>
                  <p className="text-[10px] text-[var(--text-muted)]">
                    {conv.messages.length} msgs • {conv.updatedAt}
                  </p>
                </div>
              </button>

              {conversations.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteConversation(conv.id);
                  }}
                  aria-label={`Delete ${conv.title}`}
                  className="ml-1 rounded-lg p-1 text-[var(--text-muted)] opacity-0 transition-opacity hover:bg-rose-500/15 hover:text-rose-400 group-hover:opacity-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="border-t border-[var(--border-subtle)] p-3">
        <div className="rounded-xl bg-[var(--bg-glass)] px-3 py-2 text-[11px] text-[var(--text-muted)]">
          <span className="font-medium text-[var(--text-secondary)]">
            Local Persistence
          </span>
          <p className="mt-0.5 text-[10px]">
            Stored in browser localStorage. Zero backend calls.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="ai-chat-studio"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-16"
    >
      {/* Section Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full glass-pill px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-2)]">
            <Sparkles className="h-3 w-3" />
            Interactive Neural Studio
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Aether Command Workspace
          </h2>
        </div>

        {/* Mode Switcher Pills */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl glass-pill p-1">
          {AI_TOOLS.map((tool) => {
            const active = currentToolMode === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onChangeToolMode(tool.id)}
                className={`relative flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="chatToolPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-[var(--bg-glass-hover)] border border-[var(--border-glow)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {TOOL_ICON_MAP[tool.id]}
                  <span className="hidden sm:inline">{tool.title.replace('AI ', '')}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Glassmorphic Chat Container */}
      <div className="relative flex h-[640px] overflow-hidden rounded-3xl glass-panel shadow-[0_24px_80px_rgba(0,0,0,0.42)]">
        {/* Desktop Collapsible Sidebar */}
        <AnimatePresence initial={false}>
          {sidebarOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 272, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="hidden h-full shrink-0 overflow-hidden border-r border-[var(--border-subtle)] bg-[var(--bg-glass)] lg:block"
            >
              <div className="h-full w-[272px]">{renderSidebarContent()}</div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Mobile Drawer Sidebar */}
        <AnimatePresence>
          {mobileSidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileSidebarOpen(false)}
            >
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
                className="h-full w-72 border-r border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
              >
                {renderSidebarContent()}
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Chat Viewport */}
        <div
          className="relative flex min-w-0 flex-1 flex-col"
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            attachFiles(e.dataTransfer.files);
          }}
        >
          {/* Drag Overlay */}
          {isDragging && (
            <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-[var(--bg-primary)]/80 backdrop-blur-md border-2 border-dashed border-[var(--accent-2)] rounded-3xl">
              <div className="text-center">
                <Paperclip className="mx-auto h-8 w-8 text-[var(--accent-2)]" />
                <p className="mt-2 font-display text-sm font-semibold text-[var(--text-primary)]">
                  Drop files to attach to prompt (Simulated)
                </p>
              </div>
            </div>
          )}

          {/* Chat Top Toolbar */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen((p) => !p)}
                aria-label="Toggle history sidebar"
                className="hidden h-8 w-8 items-center justify-center rounded-xl glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)] lg:flex"
              >
                <PanelLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Open mobile history sidebar"
                className="flex h-8 w-8 items-center justify-center rounded-xl glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)] lg:hidden"
              >
                <PanelLeft className="h-4 w-4" />
              </button>

              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold text-[var(--text-primary)]">
                  {activeConversation?.title ?? 'New Session'}
                </h3>
                <p className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>
                    {AI_TOOLS.find((t) => t.id === currentToolMode)?.title} •{' '}
                    {AI_MODELS.find((m) => m.id === selectedModel)?.name}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                aria-label="Chat model selector"
                value={selectedModel}
                onChange={(e) => onSelectModel(e.target.value as AIModelId)}
                className="rounded-xl glass-pill px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:outline-none"
              >
                {AI_MODELS.map((m) => (
                  <option key={m.id} value={m.id} className="bg-[#0b0d14] text-white">
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6">
            {activeConversation?.messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent-1)]/25 to-[var(--accent-2)]/25 border border-[var(--border-subtle)] shadow-[0_0_30px_var(--glow-primary)]">
                  <Sparkles className="h-6 w-6 text-[var(--accent-2)]" />
                </div>
                <h4 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                  Ready in {AI_TOOLS.find((t) => t.id === currentToolMode)?.title} Mode
                </h4>
                <p className="mt-1.5 max-w-md text-xs text-[var(--text-secondary)]">
                  Enter a prompt below, drop a mock file, or click voice input to
                  experience simulated real-time streaming.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const tool = AI_TOOLS.find((t) => t.id === currentToolMode);
                    if (tool) setInput(tool.samplePrompt);
                  }}
                  className="mt-4 rounded-xl glass-pill px-3.5 py-2 text-xs font-medium text-[var(--accent-2)] hover:border-[var(--border-glow)]"
                >
                  Insert sample {currentToolMode} prompt
                </button>
              </div>
            ) : (
              <AnimatePresence initial={false}>
                {activeConversation?.messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 14, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className={`flex gap-3 ${
                        isUser ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {!isUser && (
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent-1)] to-[var(--accent-2)] text-white shadow-[0_0_16px_var(--glow-primary)]">
                          <Bot className="h-4 w-4" />
                        </div>
                      )}

                      <div
                        className={`max-w-[86%] sm:max-w-[78%] ${
                          isUser
                            ? 'rounded-2xl rounded-tr-sm bg-gradient-to-br from-[var(--accent-1)]/25 to-[var(--accent-2)]/15 border border-[var(--border-glow)] px-4 py-3 text-[var(--text-primary)]'
                            : 'rounded-2xl rounded-tl-sm glass-pill px-4 py-3.5'
                        }`}
                      >
                        {/* User Attachments */}
                        {msg.attachments && msg.attachments.length > 0 && (
                          <div className="mb-2 flex flex-wrap gap-1.5">
                            {msg.attachments.map((file) => (
                              <span
                                key={file.id}
                                className="inline-flex items-center gap-1 rounded-lg bg-black/25 px-2 py-1 text-[11px] text-[var(--text-primary)] border border-white/10"
                              >
                                <FileText className="h-3 w-3 text-[var(--accent-2)]" />
                                <span>{file.name}</span>
                              </span>
                            ))}
                          </div>
                        )}

                        {isUser ? (
                          <p className="whitespace-pre-wrap text-sm leading-relaxed">
                            {msg.content}
                          </p>
                        ) : msg.isStreaming && msg.content.length === 0 ? (
                          <div className="space-y-2 py-1">
                            <div className="flex items-center gap-2 text-xs text-[var(--accent-2)]">
                              <Sparkles className="h-3.5 w-3.5 animate-spin" />
                              <span>Synthesizing neural response...</span>
                            </div>
                            <div className="h-2.5 w-48 rounded-full bg-[var(--bg-glass-hover)] shimmer-bar" />
                            <div className="h-2.5 w-36 rounded-full bg-[var(--bg-glass-hover)] shimmer-bar" />
                          </div>
                        ) : (
                          <MessageContent
                            content={msg.content}
                            isStreaming={msg.isStreaming}
                            generatedImage={msg.generatedImage}
                            citations={msg.citations}
                          />
                        )}

                        {/* Message Actions & Timestamp */}
                        <div className="mt-2.5 flex items-center justify-between gap-4 border-t border-[var(--border-subtle)]/60 pt-2 text-[10px] text-[var(--text-muted)]">
                          <span>{msg.timestamp}</span>
                          {!isUser && !msg.isStreaming && (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleCopyResponse(msg)}
                                aria-label="Copy AI response"
                                className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-glass-hover)] hover:text-[var(--text-primary)]"
                              >
                                {copiedId === msg.id ? (
                                  <>
                                    <Check className="h-3 w-3 text-emerald-400" />
                                    <span className="text-emerald-400">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                disabled={isGenerating}
                                onClick={() =>
                                  activeConversation &&
                                  onRegenerateMessage(activeConversation.id, msg.id)
                                }
                                aria-label="Regenerate AI response"
                                className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-glass-hover)] hover:text-[var(--text-primary)] disabled:opacity-40"
                              >
                                <RefreshCw className="h-3 w-3" />
                                <span>Regenerate</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {isUser && (
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-glass-hover)] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-primary)]">
                          AX
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-[var(--border-subtle)] bg-[var(--bg-glass)] p-3 sm:p-4"
          >
            {/* Voice Waveform Indicator */}
            <AnimatePresence>
              {isRecording && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-2.5 flex items-center justify-between rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 animate-ping rounded-full bg-rose-400" />
                    <span>Listening to voice input (simulated)...</span>
                  </div>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {[12, 20, 14, 24, 16, 22, 10].map((h, i) => (
                      <motion.span
                        key={i}
                        animate={{ height: [6, h, 6] }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.65,
                          delay: i * 0.08,
                        }}
                        className="w-1 rounded-full bg-rose-400"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Attachment Chips */}
            {attachments.length > 0 && (
              <div className="mb-2.5 flex flex-wrap gap-2">
                {attachments.map((file) => (
                  <span
                    key={file.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                  >
                    <Paperclip className="h-3 w-3 text-[var(--accent-2)]" />
                    <span className="max-w-[160px] truncate">{file.name}</span>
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
                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="flex items-end gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-2 focus-within:border-[var(--border-glow)] focus-within:shadow-[0_0_24px_var(--glow-primary)] transition-all">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={(e) => {
                  attachFiles(e.target.files);
                  e.target.value = '';
                }}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Upload file (simulated)"
                aria-label="Upload file"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-glass-hover)] hover:text-[var(--text-primary)]"
              >
                <Paperclip className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleSimulatedSampleUpload}
                title="Attach sample file"
                className="hidden h-9 shrink-0 items-center gap-1 rounded-xl px-2 text-[11px] font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-glass-hover)] hover:text-[var(--text-primary)] sm:flex"
              >
                <span>+ Sample</span>
              </button>

              <textarea
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder={`Message ${
                  AI_TOOLS.find((t) => t.id === currentToolMode)?.title ?? 'Aether'
                }...`}
                className="max-h-32 min-h-[36px] flex-1 resize-none bg-transparent py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />

              <button
                type="button"
                onClick={handleVoiceToggle}
                title="Voice input (simulated)"
                aria-label="Voice input"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                  isRecording
                    ? 'bg-rose-500/20 text-rose-400'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-glass-hover)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isRecording ? (
                  <MicOff className="h-4 w-4" />
                ) : (
                  <Mic className="h-4 w-4" />
                )}
              </button>

              <MagneticButton
                type="submit"
                disabled={isGenerating}
                aria-label="Send message"
                className="h-9 w-9 shrink-0 rounded-xl bg-gradient-to-r from-[var(--accent-1)] to-[var(--accent-2)] text-white shadow-[0_0_16px_var(--glow-primary)] disabled:opacity-45"
              >
                <ArrowUp className="h-4 w-4" />
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
