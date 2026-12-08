export default function StatusMessage({ loading, error, empty, emptyText = 'Немає даних', children }) {
  if (loading) {
    return <p className="py-6 text-center text-slate-500 dark:text-slate-400">Завантаження…</p>;
  }
  if (error) {
    return (
      <p className="rounded-lg bg-rose-100 px-4 py-3 text-center text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
        Не вдалося завантажити дані: {error}
      </p>
    );
  }
  if (empty) {
    return <p className="py-6 text-center text-slate-500 dark:text-slate-400">{emptyText}</p>;
  }
  return children;
}
