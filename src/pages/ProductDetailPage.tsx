import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import type { Product } from '../types/product';
import { useCartStore } from '../store/cartStore';
import { useFavouritesStore } from '../store/favouritesStore';

export const ProductDetailPage = () => {
	// URL parameter
	const { id } = useParams();

	// Local state
	const [product, setProduct] = useState<Product | null>(null);

	const [loading, setLoading] = useState(true);

	const [error, setError] = useState<string | null>(null);

	const addToCart = useCartStore((state) => state.addToCart);

	const quantity = useCartStore(
		(state) =>
			state.items.find((item) => item.product.id === product?.id)?.quantity ??
			0,
	);

	const toggleFavourite = useFavouritesStore((state) => state.toggleFavourites);

	const isFavourite = useFavouritesStore(
		(state) => product !== null && state.favourites.includes(product.id),
	);

	// Fetch product whenever the ID changes
	useEffect(() => {
		const controller = new AbortController();

		const fetchProduct = async () => {
			setLoading(true);
			setError(null);
			setProduct(null);

			try {
				const response = await fetch(`https://dummyjson.com/products/${id}`, {
					signal: controller.signal,
				});

				if (response.status === 404) {
					throw new Error(`We couldn't find a product with id ${id}.`);
				}

				if (!response.ok) {
					throw new Error('Failed to load product.');
				}

				const data: Product = await response.json();

				if (!controller.signal.aborted) {
					setProduct(data);
				}
			} catch (err) {
				if (!controller.signal.aborted) {
					setError(
						err instanceof Error ? err.message : 'Something went wrong.',
					);
				}
			} finally {
				if (!controller.signal.aborted) {
					setLoading(false);
				}
			}
		};

		fetchProduct();

		return () => controller.abort();
	}, [id]);

	// Reusable back link
	const backLink = (
		<Link
			to="/"
			className="mb-4 inline-block text-sm font-semibold
                 text-emerald-700 hover:underline
                 dark:text-emerald-400">
			← Back to shop
		</Link>
	);

	// Loading state
	if (loading) {
		return (
			<div>
				{backLink}
				<p>Loading product...</p>
			</div>
		);
	}

	// Error state
	if (error || !product) {
		return (
			<div>
				{backLink}

				<div
					className="rounded-xl border border-red-200
                        bg-red-50 p-10 text-center
                        text-red-700 dark:bg-red-950
                        dark:text-red-300">
					<span className="text-3xl">🔍</span>

					<h2 className="mt-2 font-bold">Product unavailable</h2>

					<p className="mt-1 text-sm">{error ?? 'Product not found.'}</p>
				</div>
			</div>
		);
	}

	const isMaxStock = quantity >= product.stock;

	// Success state
	return (
		<div>
			{backLink}

			<div className="grid gap-8 md:grid-cols-2">
				{/* Product image */}
				<div
					className="rounded-xl border border-slate-200
                        bg-white p-6 dark:border-slate-700
                        dark:bg-slate-800">
					<img
						src={product.thumbnail}
						alt={product.title}
						className="aspect-square w-full object-contain"
					/>
				</div>

				{/* Product information */}
				<div>
					<p
						className="text-xs font-semibold uppercase
                        tracking-wider text-slate-500">
						{product.brand}
					</p>

					<h1
						className="mt-1 text-3xl font-bold
                         text-slate-900 dark:text-white">
						{product.title}
					</h1>

					{/* Product badges */}
					<div className="mt-3 flex flex-wrap gap-2 text-xs">
						<span
							className="rounded-full bg-slate-100
                             px-3 py-1 dark:bg-slate-700">
							{product.category}
						</span>

						<span
							className="rounded-full bg-emerald-100
                             px-3 py-1 text-emerald-800">
							{product.stock > 0
								? `In stock - ${product.stock} left`
								: 'Out of stock'}
						</span>

						<span
							className="rounded-full bg-slate-100
                             px-3 py-1 dark:bg-slate-700">
							★ {product.rating}
						</span>
					</div>

					{/* Price */}
					<p
						className="mt-4 text-3xl font-bold
                        text-emerald-700 dark:text-emerald-400">
						${product.price.toFixed(2)}
					</p>

					{/* Description */}
					<p
						className="mt-4 leading-relaxed text-slate-600
                        dark:text-slate-300">
						{product.description}
					</p>

					{/* Action buttons */}
					<div className="mt-6 flex flex-wrap gap-3">
						<button
							onClick={() => addToCart(product)}
							disabled={isMaxStock}
							className="flex-1 rounded-lg bg-emerald-800
                         px-4 py-3 font-semibold text-white
                         hover:bg-emerald-700
                         disabled:cursor-not-allowed
                         disabled:opacity-50">
							{isMaxStock ? 'Max stock reached' : 'Add to cart'}
						</button>

						<button
							onClick={() => toggleFavourite(product.id)}
							className={`rounded-lg border px-4 py-3
                font-semibold dark:border-slate-500${
									isFavourite
										? 'border-red-200 text-red-600'
										: 'border-slate-300 text-slate-500'
								}`}>
							{isFavourite ? '♥ Favorited' : '♡ Favorite'}
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};
