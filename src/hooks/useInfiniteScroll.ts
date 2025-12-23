import { useCallback, useEffect, useRef, useState } from 'react';
import { dictionary } from '../../dictionary';
import { INITIAL_PAGE_SIZE } from '../config';
import { getEventList } from '../services/eventService';
import type { TEventListParams, TSysLogEvent } from '../types/sysLog';
import type { TEventFilters, TUseInfiniteScrollResult } from './types';

export function useInfiniteScroll(
  filters: TEventFilters
): TUseInfiniteScrollResult {
  const [events, setEvents] = useState<TSysLogEvent[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const isLoadingRef = useRef(false);

  const loadEvents = useCallback(
    async (pageNum: number, reset: boolean = false) => {
      if (isLoadingRef.current) return;

      setIsLoading(true);
      setError(null);
      isLoadingRef.current = true;

      try {
        const params: TEventListParams = {
          pageSize: INITIAL_PAGE_SIZE,
          pageNum,
          searchText: filters.searchText || undefined,
          dateFrom: filters.dateFrom || undefined,
          dateTo: filters.dateTo || undefined,
          app: filters.app || undefined,
        };

        const response = await getEventList(params);

        if (reset) {
          setEvents(response.events);
        } else {
          setEvents((prev) => [...prev, ...response.events]);
        }

        setHasMore(response.hasMore);
        setTotalCount(response.totalCount);
        setCurrentPage(pageNum);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : dictionary.errors.loadFailed;
        setError(errorMessage);
        console.error('Error loading events:', err);
      } finally {
        setIsLoading(false);
        isLoadingRef.current = false;
      }
    },
    [filters]
  );

  useEffect(() => {
    setCurrentPage(1);
    setEvents([]);
    setHasMore(true);
    loadEvents(1, true);
  }, [loadEvents]);

  const loadMore = useCallback(() => {
    if (!isLoading && hasMore && !isLoadingRef.current) {
      loadEvents(currentPage + 1, false);
    }
  }, [isLoading, hasMore, currentPage, loadEvents]);

  const reset = useCallback(() => {
    setEvents([]);
    setCurrentPage(1);
    setHasMore(true);
    setError(null);
    loadEvents(1, true);
  }, [loadEvents]);

  return {
    events,
    isLoading,
    error,
    hasMore,
    totalCount,
    loadMore,
    reset,
  };
}
