import type { NavLink as NavLinkType } from '../types/navLink';
import { NavLink } from 'react-router';
import { useCartStore } from '../store/cartStore';
import { useFavouritesStore } from '../store/favouritesStore';
import { useThemeStore } from '../store/themeStore';

type NavbarProps = {
	navLinks: NavLinkType[];
};

export const Navbar = ({ navLinks }: NavbarProps) => {
	const cartCount = useCartStore((state) =>
		state.items.reduce((total, item) => total + item.quantity, 0),
	);

	const favouritesCount = useFavouritesStore(
		(state) => state.favourites.length,
	);

	const theme = useThemeStore((state) => state.theme);
	const toggleTheme = useThemeStore((state) => state.toggleTheme);

	return (
		<nav className="flex item-center justify-between bg-white px-6 py-4 dark:bg-slate-800">
			{/* Shop Name */}
			<div className="flex gap-2">
				<a href="/" className="text-xl">
					🛍️
				</a>
				<h1 className="font-bold text-emerald-800 dark:text-emerald-400">
					SummitGear Market
				</h1>
			</div>

			{/* Nav Links */}
			<div className="flex gap-6 item-center justify-between">
				{navLinks.map((link) => (
					<NavLink
						key={link.href}
						to={link.href}
						end={link.href === '/'}
						className={({ isActive }) =>
							`rounded-lg px-3 py-2 text-sm font-medium ${
								isActive
									? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300'
									: 'text-slate-600 hover:text-emerald-700 dark:text-slate-300'
							}`
						}>
						{link.label}{' '}
						{link.href === '/cart' && cartCount > 0 && (
							<span className="rounded-full bg-emerald-800 px-1.5 py-0.5 text-xs font-semibold text-white">
								{cartCount}
							</span>
						)}
						{link.href === '/favourites' && favouritesCount > 0 && (
							<span className="rounded-full bg-emerald-800 px-1.5 py-0.5 text-xs font-semibold text-white">
								{favouritesCount}
							</span>
						)}
					</NavLink>
				))}

				{/* Toggle Theme */}
				<button
					className="text-sm border border-slate-300 cursor-pointer rounded px-2 py-1 dark:border-slate-500 dark:bg-slate-700"
					onClick={toggleTheme}>
					{theme === 'light' ? '🌙' : '☀️'}
				</button>
			</div>
		</nav>
	);
};

export default Navbar;
