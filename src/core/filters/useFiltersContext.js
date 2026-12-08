import { useContext } from 'react';
import { FiltersContext } from './FiltersContext.jsx';

export function useFiltersContext() {
  return useContext(FiltersContext);
}
