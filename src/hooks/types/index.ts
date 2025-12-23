import type { TSysLogEvent } from '../../types/sysLog';

export type TEventFilters = {
  searchText: string;
  app: string;
  dateFrom: Date | null;
  dateTo: Date | null;
};

export type TUseInfiniteScrollResult = {
  events: TSysLogEvent[];
  isLoading: boolean;
  error: string | null;
  hasMore: boolean;
  totalCount: number;
  loadMore: () => void;
  reset: () => void;
};
