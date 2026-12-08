export const ALL_CONTINENTS = 'all';

export const CONTINENTS = [
  'Africa',
  'Asia',
  'Australia-Oceania',
  'Europe',
  'North America',
  'South America',
];

export function getContinents(countries) {
  return [...new Set(countries.map((country) => country.continent))].sort();
}

export function filterByContinent(countries, continent) {
  if (continent === ALL_CONTINENTS) return countries;
  return countries.filter((country) => country.continent === continent);
}
