import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Theme store for managing dark/light mode
export const useThemeStore = create(
  persist(
    (set, get) => ({
      // State
      isDark: false,
      
      // Actions
      toggleTheme: () => {
        const newIsDark = !get().isDark;
        set({ isDark: newIsDark });
        
        // Apply theme to document
        if (newIsDark) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
      
      setTheme: (isDark) => {
        set({ isDark });
        
        // Apply theme to document
        if (isDark) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
      
      // Initialize theme on store creation
      initTheme: () => {
        // Check if user has a preference in localStorage
        const savedTheme = localStorage.getItem('navidstore-theme');
        if (savedTheme) {
          const shouldUseDark = savedTheme === 'dark';
          set({ isDark: shouldUseDark });
          if (shouldUseDark) {
            document.documentElement.classList.add('dark');
          }
        } else {
          // Check system preference
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          set({ isDark: prefersDark });
          if (prefersDark) {
            document.documentElement.classList.add('dark');
          }
        }
      }
    }),
    {
      name: 'navidstore-theme',
      partialize: (state) => ({ isDark: state.isDark })
    }
  )
);

// Selectors for better performance
export const useIsDark = () => useThemeStore((state) => state.isDark);
export const useThemeActions = () => {
  const store = useThemeStore();
  return {
    toggleTheme: store.toggleTheme,
    setTheme: store.setTheme,
    initTheme: store.initTheme,
  };
};

export default useThemeStore;