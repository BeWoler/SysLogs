export type TSysLogEvent = {
  uniqueId: string;
  type: 'error' | 'warning' | 'info';
  date: Date;
  app: string;
  message: string;
};

export type TEventListParams = {
  pageSize: number;
  pageNum: number;
  searchText?: string;
  dateFrom?: Date;
  dateTo?: Date;
  app?: string;
};

export type TEventListResponse = {
  events: TSysLogEvent[];
  totalCount: number;
  hasMore: boolean;
};
