import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  theme: 'light' | 'dark' | 'system';
  language: 'ko' | 'en';
  minecraftVersion: string;
  defaultNamespace: string;
  autoSave: boolean;
  showTutorial: boolean;
  recentConcepts: string[];
  favoritesConcepts: string[];

  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setLanguage: (language: 'ko' | 'en') => void;
  setMinecraftVersion: (version: string) => void;
  setDefaultNamespace: (namespace: string) => void;
  setAutoSave: (autoSave: boolean) => void;
  setShowTutorial: (show: boolean) => void;
  addRecentConcept: (conceptId: string) => void;
  toggleFavoriteConcept: (conceptId: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'dark',
      language: 'ko',
      minecraftVersion: '1.21',
      defaultNamespace: 'custom_map',
      autoSave: true,
      showTutorial: true,
      recentConcepts: [],
      favoritesConcepts: [],

      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      setMinecraftVersion: (version) => set({ minecraftVersion: version }),
      setDefaultNamespace: (namespace) => set({ defaultNamespace: namespace }),
      setAutoSave: (autoSave) => set({ autoSave }),
      setShowTutorial: (show) => set({ showTutorial: show }),

      addRecentConcept: (conceptId) =>
        set((state) => ({
          recentConcepts: [
            conceptId,
            ...state.recentConcepts.filter((id) => id !== conceptId),
          ].slice(0, 10),
        })),

      toggleFavoriteConcept: (conceptId) =>
        set((state) => ({
          favoritesConcepts: state.favoritesConcepts.includes(conceptId)
            ? state.favoritesConcepts.filter((id) => id !== conceptId)
            : [...state.favoritesConcepts, conceptId],
        })),
    }),
    {
      name: 'minecraft-map-generator-settings',
    }
  )
);
