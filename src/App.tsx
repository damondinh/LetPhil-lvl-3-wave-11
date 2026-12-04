// This is your storefront. Each ticket adds a piece to it.
// Start with tickets/day-1/1.1-product-type-and-card.md
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router';
import { HomePage } from './pages/HomePage';
import { FavouritesPage } from './pages/FavouritesPage';
import { CartPage } from './pages/CartPage';
import type { NavLink } from './types/navLink';
import type { Theme } from './types/theme';
import type { Product } from './types/product.ts';
import type { ProductResponse } from './types/productResponse.ts';
import { Layout } from './components/Layout';
import { ProductDetailPage } from './pages/ProductDetailPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage';
import { useCartStore } from './store/cartStore';

function App() {
	// Use state variables
	const [products, setProducts] = useState<Product[]>([]);
	const [searchText, setSearchText] = useState('');
	const [theme, setTheme] = useState<Theme>('light');
	const [favourites, setFavourites] = useState<number[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	// Toggle Light/Dark theme
	const toggleTheme = () => {
		setTheme(theme === 'light' ? 'dark' : 'light');
	};

	// Toggle Favourites
	/* avoid pushing and splice bc it mutates the original array */
	const toggleFavourite = (productId: number) => {
		setFavourites((currentFavourites) => {
			// 1. Check product exists in favourites: Remove it from favourites
			if (currentFavourites.includes(productId)) {
				return currentFavourites.filter((id) => id !== productId); // filter the id out of the favourites state
			}

			// 2. Product doesn't exist in favourites: Add it to favourites
			return [...currentFavourites, productId]; // spread operator creates copy of array and add new product id
		});
	};

	// Other variables
	const navLinks: NavLink[] = [
		{ label: 'Shop', href: '/' },
		{ label: 'Favourites', href: '/favourites', count: favourites.length },
		{
			label: 'Cart',
			href: '/cart',
		},
	];
	const company = 'SummitGear';
	const cartCount = useCartStore((state) =>
		state.items.reduce((total, item) => total + item.quantity, 0),
	);

	const fetchProducts = async () => {
		try {
			setLoading(true);

			const response = await fetch('https://dummyjson.com/products');

			if (!response.ok) {
				throw new Error(`HTTP error: ${response.status}`);
			}

			const data: ProductResponse = await response.json();

			setProducts(data.products);
		} catch (error) {
			console.error('Failed to fetch products:', error);
			setError("We couldn't load products. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	const updateDocTitle = () => {
		document.title =
			cartCount > 0 ? `SummitGear Market (${cartCount})` : 'SummitGear Market';
	};

	useEffect(() => {
		fetchProducts();
	}, []);

	useEffect(() => {
		updateDocTitle();
	}, [cartCount]);

	return (
		<Routes>
			<Route
				element={
					<Layout
						navLinks={navLinks}
						theme={theme}
						toggleTheme={toggleTheme}
						company={company}
					/>
				}>
				<Route
					index
					element={
						<HomePage
							products={products}
							favourites={favourites}
							searchText={searchText}
							setSearchText={setSearchText}
							toggleFavourite={toggleFavourite}
							onRetry={fetchProducts}
							error={error}
							loading={loading}
						/>
					}
				/>
				<Route
					path="favourites"
					element={
						<FavouritesPage
							products={products}
							favourites={favourites}
							toggleFavourite={toggleFavourite}
						/>
					}
				/>
				<Route path="cart" element={<CartPage />} />
				<Route
					path="products/:id"
					element={
						<ProductDetailPage
							favourites={favourites}
							toggleFavourite={toggleFavourite}
						/>
					}
				/>
				<Route path="*" element={<NotFoundPage />} />
			</Route>
		</Routes>
	);
}

export default App;
