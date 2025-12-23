import type { TSysLogEvent } from '../../../types/sysLog';

export type TEventItemProps = {
  event: TSysLogEvent;
};

export type TEventListProps = {
  events: TSysLogEvent[];
  isLoading: boolean;
  hasMore: boolean;
  totalCount: number;
  onLoadMore: () => void;
  error: string | null;
};
