import { useMemo } from 'react';
import { countriesUrl } from '../api/disease.js';
import { useFetch } from '../hooks/useFetch.js';
import { filterCountries, sumCountries } from './filters.js';
import { normalizeCountries } from './normalize.js';

export function useCountries(filters) {
  const { data, loading, error } = useFetch(countriesUrl, { sort: filters.sort });

  const all = useMemo(() => (data ? normalizeCountries(data) : []), [data]);
  const countries = useMemo(() => filterCountries(all, filters), [all, filters]);
  const stats = useMemo(() => sumCountries(countries), [countries]);

  return { countries, stats, loading, error };
}
