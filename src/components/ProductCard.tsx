import type { Product } from '../types/product';
import { Link } from 'react-router';
import { useCartStore } from '../store/cartStore';
import { useFavouritesStore } from '../store/favouritesStore';

type ProductCardProps = {
	product: Product;
};

export const ProductCard = ({ product }: ProductCardProps) => {
	const addToCart = useCartStore((state) => state.addToCart);
	const quantity = useCartStore(
		(state) =>
			state.items.find((item) => item.product.id === product.id)?.quantity ?? 0,
	);
	const stockLimitReached = quantity >= product.stock;
	const toggleFavourite = useFavouritesStore((state) => state.toggleFavourites);
	const isFavourite = useFavouritesStore((state) =>
		state.favourites.includes(product.id),
	);

	return (
		<div className="rounded-2xl border border-slate-200 bg-white shadow-md mt-4 dark:bg-slate-800 dark:border-none">
			{/* Image */}
			<div className="relative rounded-t-2xl flex h-80 items-center justify-center bg-slate-100 p-8 dark:bg-slate-700">
				{/* Favourites button */}
				<button
					type="button"
					onClick={() => toggleFavourite(product.id)}
					className="text-sm absolute top-4 right-4 bg-white rounded-full border border-slate-300 px-2 py-1 text-red-500 dark:bg-slate-700 dark:border-slate-500">
					{isFavourite ? '♥' : '♡'}
				</button>

				{/* Low stock badge */}
				{product.stock < 10 && (
					<div className="">
						<span className="absolute bottom-2 left-2 rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">
							Low stock
						</span>
					</div>
				)}

				{/* Image */}
				<Link to={`/products/${product.id}`}>
					<img src={product.thumbnail} alt={product.brand} />
				</Link>
			</div>

			{/* Product Description */}
			<div className="p-5">
				{product.brand && (
					<p className="text-sm font-semibold uppercase text-slate-500 dark:text-slate-400">
						{product.brand}
					</p>
				)}
				<Link to={`/products/${product.id}`}>
					<h3 className="font-bold dark:text-white">{product.title}</h3>
				</Link>

				{/* Price and Rating */}
				<div className="mt-4 flex items-center justify-between">
					<span className="text-xl font-bold text-emerald-800 dark:text-emerald-600">
						${product.price.toFixed(2)}
					</span>
					<span className="text-sm text-slate-500 dark:text-slate-400">
						{' '}
						★ {product.rating}
					</span>
				</div>

				{/* Add to Cart */}
				<button
					type="button"
					onClick={() => addToCart(product)}
					disabled={stockLimitReached}
					className="mt-4 w-full rounded-lg bg-emerald-700
             px-4 py-2 text-sm font-semibold text-white
             hover:bg-emerald-800
             disabled:cursor-not-allowed
             disabled:bg-slate-300
             disabled:text-slate-500
             dark:disabled:bg-slate-700
             dark:disabled:text-slate-400">
					{stockLimitReached ? 'Max in cart' : 'Add To Cart'}
				</button>
			</div>
		</div>
	);
};

export default ProductCard;
