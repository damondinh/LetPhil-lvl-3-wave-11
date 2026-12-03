import { Link, useLocation } from 'react-router';

export const NotFoundPage = () => {
	const location = useLocation();

	return (
		<div className="flex flex-col items-center justify-center py-24 text-center">
			<h1 className="text-8xl font-bold text-emerald-800 dark:text-emerald-400">
				404
			</h1>

			<h2 className="mt-4 text-2xl font-bold">This page wandered off</h2>

			<p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
				We couldn't find {location.pathname}.
			</p>

			<Link
				to="/"
				className="mt-6 rounded-lg bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700">
				Back to the shop
			</Link>
		</div>
	);
};

export default NotFoundPage;
