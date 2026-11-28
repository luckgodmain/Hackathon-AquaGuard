import { create } from 'zustand'

interface AppState {
  searchQuery: string
  setSearchQuery: (q: string) => void
  selectedCountry: string | null
  setSelectedCountry: (c: string | null) => void
  selectedParameter: string | null
  setSelectedParameter: (p: string | null) => void
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

export const useAppStore = create<AppState>((set) => ({
  searchQuery: '',
  setSearchQuery: (q) => set({ searchQuery: q }),
  selectedCountry: null,
  setSelectedCountry: (c) => set({ selectedCountry: c }),
  selectedParameter: null,
  setSelectedParameter: (p) => set({ selectedParameter: p }),
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}))
