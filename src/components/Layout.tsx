import { Outlet } from 'react-router';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PromoBanner } from './PromoBanner';

import type { NavLink } from '../types/navLink';
import { useThemeStore } from '../store/themeStore';

type LayoutProps = {
	navLinks: NavLink[];
	company: string;
};

export const Layout = ({ navLinks, company }: LayoutProps) => {
	const theme = useThemeStore((state) => state.theme);

	return (
		<div
			className={`${theme === 'dark' ? 'dark' : ''} flex flex-col min-h-screen bg-gray-50 dark:bg-slate-900 dark:text-white`}>
			<PromoBanner />
			<Navbar navLinks={navLinks} />

			<main className="flex-grow px-8 py-6">
				<Outlet />
			</main>
			<Footer company={company} />
		</div>
	);
};

export default Layout;
