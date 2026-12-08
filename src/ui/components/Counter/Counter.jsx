const buttonClass =
  'rounded-lg border border-slate-300 px-4 py-2 text-lg font-medium text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-700';

export default function Counter({ label, value, onIncrement, onDecrement, onReset }) {
  return (
    <div>
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="my-3 text-4xl font-bold text-slate-900 dark:text-slate-100">{value}</p>
      <div className="flex gap-2">
        <button type="button" className={buttonClass} onClick={onDecrement}>
          −
        </button>
        <button type="button" className={buttonClass} onClick={onIncrement}>
          +
        </button>
        <button type="button" className={buttonClass} onClick={onReset}>
          Скинути
        </button>
      </div>
    </div>
  );
}
