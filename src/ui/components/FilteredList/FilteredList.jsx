import { formatNumber } from '../../../core/utils/format.js';

export default function FilteredList({ items, categories, category, allValue, onCategoryChange }) {
  return (
    <div>
      <select
        className="mb-3 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        <option value={allValue}>Усі континенти</option>
        {categories.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
      {items.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">Нічого не знайдено</p>
      ) : (
        <ul className="divide-y divide-slate-200 dark:divide-slate-700">
          {items.map((item) => (
            <li key={item.iso} className="flex items-center justify-between py-2 text-sm">
              <span className="font-medium text-slate-900 dark:text-slate-100">{item.name}</span>
              <span className="text-slate-500 dark:text-slate-400">
                {item.continent} · {formatNumber(item.cases)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
