import { ALL_CONTINENTS } from '../countries/continents.js';

export const defaultFilters = {
  search: '',
  continent: ALL_CONTINENTS,
  minCases: '',
  sort: 'cases',
};

export const sortOptions = [
  { value: 'cases', label: 'Випадки' },
  { value: 'deaths', label: 'Смерті' },
  { value: 'recovered', label: 'Одужання' },
  { value: 'active', label: 'Активні' },
  { value: 'population', label: 'Населення' },
];
