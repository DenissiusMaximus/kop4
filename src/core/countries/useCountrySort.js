import { useMemo, useState } from 'react';
import { sortCountries } from './sort.js';

export function useCountrySort(countries, resetKey) {
  const [manual, setManual] = useState(null);

  const active = manual && manual.resetKey === resetKey ? manual : null;
  const sorted = useMemo(
    () => (active ? sortCountries(countries, active.key, active.direction) : countries),
    [countries, active],
  );

  function toggleSort(key) {
    if (active && active.key === key) {
      setManual({ ...active, direction: active.direction === 'asc' ? 'desc' : 'asc' });
      return;
    }
    setManual({ key, direction: 'desc', resetKey });
  }

  return {
    sorted,
    sortKey: active ? active.key : null,
    direction: active ? active.direction : 'desc',
    toggleSort,
  };
}
