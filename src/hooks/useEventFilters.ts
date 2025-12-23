import { useCallback, useEffect, useState } from 'react';
import { SEARCH_DEBOUNCE_MS } from '../config/constants';
import type { TEventFilters } from './types';
import { useDebounce } from './useDebounce';

export function useEventFilters() {
  const [inputSearchText, setInputSearchText] = useState<string>('');
  const debouncedSearchText = useDebounce(inputSearchText, SEARCH_DEBOUNCE_MS);

  const [filters, setFilters] = useState<TEventFilters>({
    searchText: '',
    app: '',
    dateFrom: null,
    dateTo: null,
  });

  useEffect(() => {
    setFilters((prev) => ({ ...prev, searchText: debouncedSearchText }));
  }, [debouncedSearchText]);

  const updateSearchText = useCallback((text: string) => {
    setInputSearchText(text);
  }, []);

  const updateApp = useCallback((app: string) => {
    setFilters((prev) => ({ ...prev, app }));
  }, []);

  const updateDateFrom = useCallback((date: Date | null) => {
    setFilters((prev) => ({ ...prev, dateFrom: date }));
  }, []);

  const updateDateTo = useCallback((date: Date | null) => {
    setFilters((prev) => ({ ...prev, dateTo: date }));
  }, []);

  const resetFilters = useCallback(() => {
    setInputSearchText('');
    setFilters({
      searchText: '',
      app: '',
      dateFrom: null,
      dateTo: null,
    });
  }, []);

  return {
    filters,
    inputSearchText,
    updateSearchText,
    updateApp,
    updateDateFrom,
    updateDateTo,
    resetFilters,
  };
}
