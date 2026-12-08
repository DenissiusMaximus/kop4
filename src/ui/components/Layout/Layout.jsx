import { Link, Outlet } from 'react-router';
import ThemeToggle from '../ThemeToggle/ThemeToggle.jsx';

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link to="/" className="text-xl font-bold">
            Епідемстатистика COVID-19
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-6 px-6 py-6">
        <Outlet />
      </main>
    </div>
  );
}
