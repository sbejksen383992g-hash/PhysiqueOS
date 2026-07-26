import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAppStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      sidebarOpen: true,
      soundEnabled: true,
      animationsEnabled: true,
      activeBackground: 'default',
      
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebar: (open) => set({ sidebarOpen: open }),
      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
      setAnimationsEnabled: (enabled) => set({ animationsEnabled: enabled }),
      setActiveBackground: (bg) => set({ activeBackground: bg }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'physiqueos-storage',
    }
  )
);
