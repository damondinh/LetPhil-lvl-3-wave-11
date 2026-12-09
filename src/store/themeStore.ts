import { create } from 'zustand';
import type { Theme } from '../types/theme';
import { persist } from 'zustand/middleware';

type ThemeState = {
	theme: Theme;
	toggleTheme: () => void;
};

export const useThemeStore = create<ThemeState>()(
	persist(
		(set) => ({
			theme: 'light',
			toggleTheme: () =>
				set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
		}),
		{
			name: 'summitgear-theme',
		},
	),
);
