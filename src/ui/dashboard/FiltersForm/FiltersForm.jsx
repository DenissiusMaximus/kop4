import { CONTINENTS } from '../../../core/countries/continents.js';
import { sortOptions } from '../../../core/filters/defaults.js';

const fieldClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100';
const labelClass = 'block text-sm text-slate-600 dark:text-slate-300';

export default function FiltersForm({ register, onReset }) {
  return (
    <form className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5" onSubmit={(event) => event.preventDefault()}>
      <label className={labelClass}>
        Пошук країни
        <input type="search" placeholder="Наприклад, Ukraine" className={fieldClass} {...register('search')} />
      </label>
      <label className={labelClass}>
        Континент
        <select className={fieldClass} {...register('continent')}>
          <option value="all">Усі</option>
          {CONTINENTS.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label className={labelClass}>
        Мінімум випадків
        <input type="number" min="0" placeholder="0" className={fieldClass} {...register('minCases')} />
      </label>
      <label className={labelClass}>
        Сортування (сервер)
        <select className={fieldClass} {...register('sort')}>
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <div className="flex items-end">
        <button
          type="button"
          className="w-full rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-700"
          onClick={onReset}
        >
          Скинути фільтри
        </button>
      </div>
    </form>
  );
}
