import { useSearchParams } from 'react-router-dom';
import { useCallback } from 'react';

export function useUrlFilters<T extends Record<string, string>>(defaultFilters: T) {
  const [searchParams, setSearchParams] = useSearchParams();

  const getFilter = useCallback((key: keyof T): string => {
    return searchParams.get(key as string) || defaultFilters[key];
  }, [searchParams, defaultFilters]);

  const setFilter = useCallback((key: keyof T, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value && value !== 'all') {
      newParams.set(key as string, value);
    } else {
      newParams.delete(key as string);
    }
    setSearchParams(newParams);
  }, [searchParams, setSearchParams]);

  const clearFilters = useCallback(() => {
    setSearchParams(new URLSearchParams());
  }, [setSearchParams]);

  return { getFilter, setFilter, clearFilters };
}
