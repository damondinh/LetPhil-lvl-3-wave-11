// This is your storefront. Each ticket adds a piece to it.
// Start with tickets/day-1/1.1-product-type-and-card.md
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router';
import { HomePage } from './pages/HomePage';
import { FavouritesPage } from './pages/FavouritesPage';
import { CartPage } from './pages/CartPage';
import type { NavLink } from './types/navLink';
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
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	// Other variables
	const navLinks: NavLink[] = [
		{ label: 'Shop', href: '/' },
		{ label: 'Favourites', href: '/favourites' },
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
			<Route element={<Layout navLinks={navLinks} company={company} />}>
				<Route
					index
					element={
						<HomePage
							products={products}
							searchText={searchText}
							setSearchText={setSearchText}
							onRetry={fetchProducts}
							error={error}
							loading={loading}
						/>
					}
				/>
				<Route
					path="favourites"
					element={<FavouritesPage products={products} />}
				/>
				<Route path="cart" element={<CartPage />} />
				<Route path="products/:id" element={<ProductDetailPage />} />
				<Route path="*" element={<NotFoundPage />} />
			</Route>
		</Routes>
	);
}

export default App;
