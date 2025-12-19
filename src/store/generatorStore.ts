import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  Concept,
  GeneratorOptions,
  GeneratedMap,
  GenerationStep,
  GenerationProgress,
  ChatMessage,
} from '@/types';

interface GeneratorState {
  currentStep: GenerationStep;
  selectedConcept: Concept | null;
  options: GeneratorOptions | null;
  generatedMap: GeneratedMap | null;
  progress: GenerationProgress;
  chatMessages: ChatMessage[];
  isGenerating: boolean;
  error: string | null;

  setCurrentStep: (step: GenerationStep) => void;
  setSelectedConcept: (concept: Concept | null) => void;
  setOptions: (options: GeneratorOptions) => void;
  updateOptions: (updates: Partial<GeneratorOptions>) => void;
  setGeneratedMap: (map: GeneratedMap) => void;
  setProgress: (progress: Partial<GenerationProgress>) => void;
  addChatMessage: (message: ChatMessage) => void;
  clearChatMessages: () => void;
  setIsGenerating: (isGenerating: boolean) => void;
  setGenerating: (isGenerating: boolean) => void;
  startGeneration: () => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialProgress: GenerationProgress = {
  stage: 'idle',
  progress: 0,
  message: '',
  isComplete: false,
};

const initialOptions: GeneratorOptions = {
  worldName: '',
  concept: {} as Concept,
  difficulty: 'medium',
  size: 'medium',
  playerCount: { min: 1, max: 10 },
  includeRules: true,
  includeScoreboard: true,
  includeEffects: true,
  customizations: {},
};

export const useGeneratorStore = create<GeneratorState>()(
  persist(
    (set) => ({
      currentStep: 'concept-selection',
      selectedConcept: null,
      options: null,
      generatedMap: null,
      progress: initialProgress,
      chatMessages: [],
      isGenerating: false,
      error: null,

      setCurrentStep: (step) => set({ currentStep: step }),

      setSelectedConcept: (concept) =>
        set({
          selectedConcept: concept,
          options: concept
            ? {
                ...initialOptions,
                concept,
                worldName: concept.name,
              }
            : null,
        }),

      setOptions: (options) => set({ options }),

      updateOptions: (updates) =>
        set((state) => ({
          options: state.options ? { ...state.options, ...updates } : null,
        })),

      setGeneratedMap: (map) => set({ generatedMap: map }),

      setProgress: (progress) =>
        set((state) => ({
          progress: { ...state.progress, ...progress },
        })),

      addChatMessage: (message) =>
        set((state) => ({
          chatMessages: [...state.chatMessages, message],
        })),

      clearChatMessages: () => set({ chatMessages: [] }),

      setIsGenerating: (isGenerating) => set({ isGenerating }),

      setGenerating: (isGenerating) => set({ isGenerating }),

      startGeneration: () =>
        set({
          isGenerating: true,
          progress: { stage: 'analyzing', progress: 0, message: '생성을 시작합니다...' },
          error: null,
        }),

      setError: (error) => set({ error }),

      reset: () =>
        set({
          currentStep: 'concept-selection',
          selectedConcept: null,
          options: null,
          generatedMap: null,
          progress: initialProgress,
          chatMessages: [],
          isGenerating: false,
          error: null,
        }),
    }),
    {
      name: 'minecraft-map-generator',
      partialize: (state) => ({
        selectedConcept: state.selectedConcept,
        options: state.options,
        chatMessages: state.chatMessages.slice(-20),
      }),
    }
  )
);
