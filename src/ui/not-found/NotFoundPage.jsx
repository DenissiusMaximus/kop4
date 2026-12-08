import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="py-16 text-center">
      <p className="text-6xl font-bold text-slate-400">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Сторінку не знайдено</h1>
      <Link to="/" className="mt-6 inline-block text-blue-600 hover:underline dark:text-blue-400">
        На головну
      </Link>
    </div>
  );
}
