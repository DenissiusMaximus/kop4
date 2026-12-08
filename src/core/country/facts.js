import { formatDate, formatNumber } from '../utils/format.js';

export function buildFacts(country) {
  return [
    { label: 'Континент', value: country.continent },
    { label: 'Населення', value: formatNumber(country.population) },
    { label: 'Випадки', value: formatNumber(country.cases) },
    { label: 'Нові випадки сьогодні', value: formatNumber(country.todayCases) },
    { label: 'Одужало', value: formatNumber(country.recovered) },
    { label: 'Смерті', value: formatNumber(country.deaths) },
    { label: 'Активні', value: formatNumber(country.active) },
    { label: 'Критичні', value: formatNumber(country.critical) },
    { label: 'Тести', value: formatNumber(country.tests) },
    { label: 'Випадків на млн', value: formatNumber(country.casesPerOneMillion) },
    { label: 'Смертей на млн', value: formatNumber(country.deathsPerOneMillion) },
    { label: 'Оновлено', value: formatDate(country.updated) },
  ];
}
