import { useMemo } from 'react';
import { NOT_FOUND_MESSAGE, countryUrl } from '../api/disease.js';
import { normalizeCountry } from '../countries/normalize.js';
import { useFetch } from '../hooks/useFetch.js';

export function useCountry(iso) {
  const { data, loading, error } = useFetch(countryUrl(iso));
  const country = useMemo(() => (data ? normalizeCountry(data) : null), [data]);

  return { country, loading, error, notFound: error === NOT_FOUND_MESSAGE };
}
