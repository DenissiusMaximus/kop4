const toneStyles = {
  good: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  bad: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
  neutral: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
};

export default function KpiCard({ title, value, change, tone = 'neutral' }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">{value}</p>
      <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${toneStyles[tone]}`}>
        {change}
      </span>
    </div>
  );
}
