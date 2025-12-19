import { Concept, GeneratorOptions, GeneratedMap, ChatMessage } from './generator';

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: APIError;
}

export interface APIError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface GenerateRequest {
  concept: Concept;
  options: GeneratorOptions;
  customPrompt?: string;
}

export interface GenerateResponse {
  map: GeneratedMap;
  warnings?: string[];
}

export interface ExportRequest {
  mapId: string;
  format: 'datapack' | 'mcworld' | 'schematic';
  options?: ExportOptions;
}

export interface ExportOptions {
  includeResourcePack?: boolean;
  compressionLevel?: number;
  splitStructures?: boolean;
}

export interface ExportResponse {
  downloadUrl: string;
  fileName: string;
  fileSize: number;
  expiresAt: Date;
}

export interface ChatRequest {
  mapId?: string;
  messages: ChatMessage[];
  context?: {
    concept?: Concept;
    options?: GeneratorOptions;
  };
}

export interface ChatResponse {
  message: ChatMessage;
  suggestions?: string[];
  modifiedOptions?: Partial<GeneratorOptions>;
}

export interface PreviewRequest {
  mapId: string;
  quality: 'low' | 'medium' | 'high';
  layer?: number;
}

export interface PreviewResponse {
  blocks: Array<{
    x: number;
    y: number;
    z: number;
    blockId: string;
    color: string;
  }>;
  size: { width: number; height: number; depth: number };
  totalBlocks: number;
}

export interface TemplateListResponse {
  templates: Array<{
    id: string;
    name: string;
    description: string;
    category: string;
    previewImage: string;
    downloadCount: number;
    rating: number;
  }>;
  total: number;
  page: number;
  pageSize: number;
}

export interface HealthCheckResponse {
  status: 'ok' | 'degraded' | 'error';
  version: string;
  uptime: number;
  services: {
    ai: boolean;
    storage: boolean;
  };
}
