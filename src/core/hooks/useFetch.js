import { useEffect, useState } from 'react';
import { fetchJson } from '../api/disease.js';

export function useFetch(url, params = {}) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  const query = new URLSearchParams(params).toString();
  const fullUrl = query ? `${url}?${query}` : url;

  useEffect(() => {
    let ignore = false;
    setState((current) => ({ ...current, loading: true, error: null }));

    fetchJson(fullUrl)
      .then((data) => {
        if (!ignore) setState({ data, loading: false, error: null });
      })
      .catch((err) => {
        if (!ignore) setState({ data: null, loading: false, error: err.message });
      });

    return () => {
      ignore = true;
    };
  }, [fullUrl]);

  return state;
}
