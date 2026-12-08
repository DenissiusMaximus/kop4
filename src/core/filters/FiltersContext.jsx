import { createContext } from 'react';
import { useFilters } from './useFilters.js';

export const FiltersContext = createContext(null);

export function FiltersProvider({ children }) {
  const filters = useFilters();

  return <FiltersContext value={filters}>{children}</FiltersContext>;
}
