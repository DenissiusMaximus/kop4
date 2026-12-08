import { useState } from 'react';
import { ALL_CONTINENTS, filterByContinent, getContinents } from './continents.js';

export function useContinentFilter(countries) {
  const [continent, setContinent] = useState(ALL_CONTINENTS);

  return {
    continent,
    setContinent,
    continents: getContinents(countries),
    filtered: filterByContinent(countries, continent),
  };
}
