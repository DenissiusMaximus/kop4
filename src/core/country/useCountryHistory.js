import { useMemo } from 'react';
import { historyUrl } from '../api/disease.js';
import { useFetch } from '../hooks/useFetch.js';
import { timelineToPoints } from './timeline.js';

export function useCountryHistory(iso, days) {
  const { data, loading, error } = useFetch(historyUrl(iso), { lastdays: days });
  const points = useMemo(() => (data ? timelineToPoints(data.timeline) : []), [data]);

  return { points, loading, error };
}
