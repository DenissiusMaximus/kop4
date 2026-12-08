import { filterByContinent } from './continents.js';

export function filterCountries(countries, { search, continent, minCases }) {
  const query = search.trim().toLowerCase();
  const min = Number(minCases) || 0;

  return filterByContinent(countries, continent).filter(
    (country) => country.name.toLowerCase().includes(query) && country.cases >= min,
  );
}

export function sumCountries(countries) {
  const total = {
    cases: 0,
    todayCases: 0,
    recovered: 0,
    todayRecovered: 0,
    deaths: 0,
    todayDeaths: 0,
    active: 0,
    population: 0,
  };

  for (const country of countries) {
    for (const key of Object.keys(total)) {
      total[key] += country[key] ?? 0;
    }
  }

  return total;
}
