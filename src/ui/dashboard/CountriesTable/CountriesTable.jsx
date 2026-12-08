import { formatNumber } from '../../../core/utils/format.js';

const columns = [
  { key: 'name', label: 'Країна' },
  { key: 'continent', label: 'Континент' },
  { key: 'cases', label: 'Випадки', numeric: true },
  { key: 'recovered', label: 'Одужало', numeric: true },
  { key: 'deaths', label: 'Смерті', numeric: true },
  { key: 'population', label: 'Населення', numeric: true },
];

export default function CountriesTable({ countries, sortKey, direction, onSort, onSelect }) {
  return (
    <div className="max-h-[32rem] overflow-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table className="w-full text-sm">
        <thead className="sticky top-0 bg-slate-100 text-left text-slate-600 dark:bg-slate-900 dark:text-slate-300">
          <tr>
            <th className="px-3 py-2">Прапор</th>
            {columns.map((column) => (
              <th
                key={column.key}
                className={`cursor-pointer select-none px-3 py-2 hover:text-blue-600 ${column.numeric ? 'text-right' : ''}`}
                onClick={() => onSort(column.key)}
              >
                {column.label}
                {sortKey === column.key && (direction === 'asc' ? ' ▲' : ' ▼')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
          {countries.map((country) => (
            <tr
              key={country.iso}
              tabIndex={0}
              className="cursor-pointer text-slate-800 hover:bg-blue-50 dark:text-slate-100 dark:hover:bg-slate-700"
              onClick={() => onSelect(country.iso)}
              onKeyDown={(event) => event.key === 'Enter' && onSelect(country.iso)}
            >
              <td className="px-3 py-2">
                <img src={country.flag} alt={country.name} className="h-4 w-6 object-cover" />
              </td>
              <td className="px-3 py-2 font-medium">{country.name}</td>
              <td className="px-3 py-2">{country.continent}</td>
              <td className="px-3 py-2 text-right">{formatNumber(country.cases)}</td>
              <td className="px-3 py-2 text-right">{formatNumber(country.recovered)}</td>
              <td className="px-3 py-2 text-right">{formatNumber(country.deaths)}</td>
              <td className="px-3 py-2 text-right">{formatNumber(country.population)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
