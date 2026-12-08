import { create } from 'zustand';
import type { Theme } from '../types/theme';

type ThemeState = {
	theme: Theme;
	toggleTheme: () => void;
};

export const useThemeStore = create<ThemeState>((set) => ({
	theme: 'light',
	toggleTheme: () =>
		set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
}));
