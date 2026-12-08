import type { Product } from '../types/product';
import { ProductAll } from '../components/ProductAll.tsx';
import { EmptyState } from '../components/EmptyState.tsx';
import { useFavouritesStore } from '../store/favouritesStore.ts';

type FavouritesPageProps = {
	products: Product[];
};

export const FavouritesPage = ({ products }: FavouritesPageProps) => {
	const favourites = useFavouritesStore((state) => state.favourites);
	const favouriteProducts = products.filter((product) =>
		favourites.includes(product.id),
	);

	return (
		<div>
			<h1 className="text-xl font-bold mt-6 dark:text-white">
				Your favourites
				<span className="text-sm text-slate-400">
					{' '}
					({favouriteProducts.length})
				</span>
			</h1>

			{favouriteProducts.length === 0 ? (
				<EmptyState message="Save products by clicking the heart button." />
			) : (
				<ProductAll products={favouriteProducts} />
			)}
		</div>
	);
};
export default FavouritesPage;
