export type NavView = 'home' | 'explore' | 'features' | 'about';

export type ThemeId = 'obsidian' | 'nebula' | 'aurora' | 'solaris';

export type AIToolId =
  | 'chat'
  | 'image'
  | 'coding'
  | 'research'
  | 'writing'
  | 'assistant';

export type AIModelId = 'aether-4-pro' | 'aether-4-flash' | 'aether-vision-x';

export interface FileAttachment {
  id: string;
  name: string;
  size: string;
  type: 'image' | 'code' | 'document' | 'data';
}

export interface SimulatedImageResult {
  prompt: string;
  palette: [string, string, string];
  aspect: '16:9' | '1:1' | '4:5';
  seed: number;
  style: string;
}

export interface CitationItem {
  title: string;
  domain: string;
  relevance: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  toolMode?: AIToolId;
  model?: AIModelId;
  attachments?: FileAttachment[];
  generatedImage?: SimulatedImageResult;
  citations?: CitationItem[];
  isStreaming?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  toolMode: AIToolId;
  model: AIModelId;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface AppSettings {
  theme: ThemeId;
  particleDensity: 'low' | 'medium' | 'high';
  streamSpeed: 'instant' | 'balanced' | 'cinematic';
  enable3DScene: boolean;
  defaultModel: AIModelId;
  reducedMotion: boolean;
}

export interface AIToolCardMeta {
  id: AIToolId;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  accentFrom: string;
  accentTo: string;
  samplePrompt: string;
  capabilities: string[];
}

export interface ExplorePromptItem {
  id: string;
  title: string;
  category: 'Reasoning' | 'Visuals' | 'Engineering' | 'Research' | 'Writing';
  toolMode: AIToolId;
  prompt: string;
  previewTag: string;
  complexity: 'Fast' | 'Deep' | 'Multimodal';
}
