import type { TEventFilters } from '../../../hooks/types';
import type { TSysLogEvent } from '../../../types/sysLog';

export type TSysLogsScreenProps = {
  filters: TEventFilters;
  inputSearchText: string;
  events: TSysLogEvent[];
  isLoading: boolean;
  hasMore: boolean;
  totalCount: number;
  error: string | null;
  onSearchTextChange: (value: string) => void;
  onAppChange: (value: string) => void;
  onDateFromChange: (date: Date | null) => void;
  onDateToChange: (date: Date | null) => void;
  onResetFilters: () => void;
  onLoadMore: () => void;
};
