import { Datapack, MinecraftStructure, MinecraftCommand } from './minecraft';

export type ConceptCategory =
  | 'education'
  | 'rpg'
  | 'survival'
  | 'tower-defense'
  | 'minigame'
  | 'korean-traditional'
  | 'future-city'
  | 'custom';

export type EducationSubject =
  | 'physics'
  | 'chemistry'
  | 'biology'
  | 'earth-science'
  | 'math'
  | 'history'
  | 'korean'
  | 'english';

export type GameGenre =
  | 'rpg'
  | 'survival'
  | 'tower-defense'
  | 'puzzle'
  | 'parkour'
  | 'pvp'
  | 'adventure';

export interface ConceptMaterial {
  name: string;
  mcBlock?: string;
  mcItem?: string;
  mcEntity?: string;
}

export interface MinecraftImplementation {
  blocks: string[];
  entities?: string[];
  items?: string[];
  mechanics: string[];
  commands: string[];
  resultObservation?: string;
}

export interface EducationExperiment {
  id: string;
  name: string;
  grade: number;
  unit: string;
  objectives: string[];
  materials: ConceptMaterial[];
  procedure: string[];
  minecraftImplementation: MinecraftImplementation;
}

export interface GameConcept {
  id: string;
  name: string;
  description: string;
  genre: GameGenre;
  features: string[];
  mechanics: string[];
  commands: string[];
}

export interface RPGClass {
  id: string;
  name: string;
  description: string;
  baseStats: {
    hp: number;
    mp: number;
    str: number;
    dex: number;
    int: number;
    luk: number;
  };
  skills: RPGSkill[];
  equipment: {
    weapon: string;
    armor: string;
    shield: boolean;
  };
  passives: string[];
}

export interface RPGSkill {
  id: string;
  name: string;
  mpCost: number;
  damage?: number;
  heal?: number;
  cooldown: number;
  description?: string;
  effect?: string;
  element?: string;
  aoe?: boolean;
  hits?: number;
  condition?: string;
}

export interface RPGQuest {
  id: string;
  chapter?: number;
  name: string;
  description: string;
  objectives: string[];
  rewards: {
    exp: number;
    gold: number;
    items: string[];
  };
  nextQuest?: string;
  unlocks?: string[];
  epilogue?: boolean;
}

export interface RPGDungeon {
  id: string;
  name: string;
  levelReq: number;
  floors: number;
  monsters: string[];
  boss: {
    name: string;
    hp: number;
    attacks?: string[];
    phases?: Array<{
      hp: string;
      pattern: string;
    }>;
  };
  rewards: string[];
}

export interface ConceptCurriculum {
  grade: number;
  subject: string;
  unit?: string;
}

export interface Concept {
  id: string;
  name: string;
  description: string;
  category: ConceptCategory;
  subcategory?: string;
  icon: string;
  color: string;
  tags: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedSize: 'small' | 'medium' | 'large';
  features: string[];
  previewImage?: string;
  curriculum?: ConceptCurriculum;
  playerCount?: { min: number; max: number };
  estimatedBuildTime?: number;
  minecraftVersion?: string;
}

export interface GeneratorOptions {
  worldName: string;
  concept: Concept;
  difficulty: 'easy' | 'medium' | 'hard';
  size: 'small' | 'medium' | 'large';
  playerCount: { min: number; max: number };
  includeRules: boolean;
  includeScoreboard: boolean;
  includeEffects: boolean;
  customizations: Record<string, unknown>;
}

export interface GeneratedMap {
  id: string;
  name: string;
  concept: Concept;
  options: GeneratorOptions;
  datapack: Datapack;
  structures: MinecraftStructure[];
  commands: MinecraftCommand[];
  preview: MapPreview;
  createdAt: Date;
}

export interface MapPreview {
  blocks: Array<{
    x: number;
    y: number;
    z: number;
    blockId: string;
    color: string;
  }>;
  entities: Array<{
    x: number;
    y: number;
    z: number;
    entityId: string;
  }>;
  size: { width: number; height: number; depth: number };
}

export type GenerationStep =
  | 'concept-selection'
  | 'options'
  | 'customization'
  | 'generation'
  | 'preview'
  | 'export';

export type GenerationStage =
  | 'idle'
  | 'analyzing'
  | 'generating'
  | 'building-structures'
  | 'creating-functions'
  | 'setting-up-scoreboards'
  | 'finalizing'
  | 'complete'
  | 'error';

export interface GenerationProgress {
  step?: GenerationStep;
  stage: GenerationStage;
  progress: number;
  message: string;
  isComplete?: boolean;
  error?: string;
  details?: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  metadata?: {
    conceptSuggestions?: Concept[];
    commandSuggestions?: MinecraftCommand[];
    modificationApplied?: boolean;
  };
}

export interface AIGenerationRequest {
  concept: Concept;
  options: GeneratorOptions;
  chatHistory: ChatMessage[];
  customPrompt?: string;
}

export interface AIGenerationResponse {
  success: boolean;
  datapack?: Datapack;
  structures?: MinecraftStructure[];
  commands?: MinecraftCommand[];
  suggestions?: string[];
  error?: string;
}
