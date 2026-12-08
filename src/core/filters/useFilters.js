import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useDebounce } from '../hooks/useDebounce.js';
import { defaultFilters } from './defaults.js';

export function useFilters() {
  const { register, watch, reset } = useForm({ defaultValues: defaultFilters });

  const serialized = JSON.stringify(watch());
  const debouncedSerialized = useDebounce(serialized, 400);
  const filters = useMemo(() => JSON.parse(debouncedSerialized), [debouncedSerialized]);

  return {
    register,
    filters,
    resetFilters: () => reset(defaultFilters),
  };
}
