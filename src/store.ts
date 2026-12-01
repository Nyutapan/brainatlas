import { create } from "zustand";
import type { Category } from "./demo/catalog";

type SelectionSource = "search" | "list" | "viewer" | "related";
type Mode = "surface" | "wireframe";
export type Plane = "axial" | "coronal" | "sagittal";

type AtlasState = {
  selectedId: string | null;
  selectionSource: SelectionSource | null;
  query: string;
  category: Category | "all";
  mode: Mode;
  plane: Plane;
  opacity: number;
  isolated: boolean;
  sidebarOpen: boolean;
  detailsOpen: boolean;
  selectStructure: (id: string, source: SelectionSource) => void;
  clearSelection: () => void;
  setQuery: (query: string) => void;
  setCategory: (category: Category | "all") => void;
  setMode: (mode: Mode) => void;
  setPlane: (plane: Plane) => void;
  setOpacity: (opacity: number) => void;
  toggleIsolation: () => void;
  togglePanel: (panel: "sidebarOpen" | "detailsOpen") => void;
};

export const useAtlas = create<AtlasState>((set) => ({
  selectedId: "brain",
  selectionSource: null,
  query: "",
  category: "all",
  mode: "surface",
  plane: "axial",
  opacity: 100,
  isolated: false,
  sidebarOpen: true,
  detailsOpen: true,
  selectStructure: (selectedId, selectionSource) => set((state) => ({
    selectedId,
    selectionSource,
    detailsOpen: true,
    isolated: state.selectedId === selectedId && state.isolated,
  })),
  clearSelection: () => set({ selectedId: null, selectionSource: null, isolated: false }),
  setQuery: (query) => set({ query }),
  setCategory: (category) => set({ category }),
  setMode: (mode) => set({ mode }),
  setPlane: (plane) => set({ plane }),
  setOpacity: (opacity) => set({ opacity }),
  toggleIsolation: () => set((state) => ({ isolated: Boolean(state.selectedId) && !state.isolated })),
  togglePanel: (panel) => set((state) => ({ [panel]: !state[panel] })),
}));
