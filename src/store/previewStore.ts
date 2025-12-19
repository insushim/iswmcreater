import { create } from 'zustand';
import { MapPreview, MinecraftStructure } from '@/types';

interface PreviewState {
  preview: MapPreview | null;
  structures: MinecraftStructure[];
  selectedStructure: string | null;
  viewMode: '3d' | '2d-top' | '2d-side';
  layer: number;
  showGrid: boolean;
  showEntities: boolean;
  cameraPosition: { x: number; y: number; z: number };
  cameraTarget: { x: number; y: number; z: number };
  isLoading: boolean;

  setPreview: (preview: MapPreview | null) => void;
  setStructures: (structures: MinecraftStructure[]) => void;
  setSelectedStructure: (id: string | null) => void;
  setViewMode: (mode: '3d' | '2d-top' | '2d-side') => void;
  setLayer: (layer: number) => void;
  setShowGrid: (show: boolean) => void;
  setShowEntities: (show: boolean) => void;
  setCameraPosition: (position: { x: number; y: number; z: number }) => void;
  setCameraTarget: (target: { x: number; y: number; z: number }) => void;
  setIsLoading: (loading: boolean) => void;
  reset: () => void;
}

export const usePreviewStore = create<PreviewState>((set) => ({
  preview: null,
  structures: [],
  selectedStructure: null,
  viewMode: '3d',
  layer: 0,
  showGrid: true,
  showEntities: true,
  cameraPosition: { x: 20, y: 20, z: 20 },
  cameraTarget: { x: 0, y: 0, z: 0 },
  isLoading: false,

  setPreview: (preview) => set({ preview }),
  setStructures: (structures) => set({ structures }),
  setSelectedStructure: (id) => set({ selectedStructure: id }),
  setViewMode: (mode) => set({ viewMode: mode }),
  setLayer: (layer) => set({ layer }),
  setShowGrid: (show) => set({ showGrid: show }),
  setShowEntities: (show) => set({ showEntities: show }),
  setCameraPosition: (position) => set({ cameraPosition: position }),
  setCameraTarget: (target) => set({ cameraTarget: target }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  reset: () =>
    set({
      preview: null,
      structures: [],
      selectedStructure: null,
      viewMode: '3d',
      layer: 0,
      showGrid: true,
      showEntities: true,
      cameraPosition: { x: 20, y: 20, z: 20 },
      cameraTarget: { x: 0, y: 0, z: 0 },
      isLoading: false,
    }),
}));
