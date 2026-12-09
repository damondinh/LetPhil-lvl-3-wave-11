import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type FavouritesState = {
	favourites: number[];
	toggleFavourites: (id: number) => void;
};

export const useFavouritesStore = create<FavouritesState>()(
	persist(
		(set) => ({
			favourites: [],
			toggleFavourites: (productId) =>
				set((state) => {
					// 1. Check product exists in favourites: Remove it from favourites
					if (state.favourites.includes(productId)) {
						return {
							favourites: state.favourites.filter((id) => id !== productId),
						};
					}

					// 2. Product doesn't exist in favourites: Add it to favourites
					return { favourites: [...state.favourites, productId] };
				}),
		}),
		{
			name: 'summitgear-favourites',
		},
	),
);
