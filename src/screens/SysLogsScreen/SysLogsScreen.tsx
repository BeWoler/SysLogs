import type { FC } from 'react';
import { EventList, FiltersPanel } from '../../components';
import styles from './styles/SysLogsScreen.module.css';
import type { TSysLogsScreenProps } from './types';

export const SysLogsScreen: FC<TSysLogsScreenProps> = ({
  filters,
  inputSearchText,
  events,
  isLoading,
  hasMore,
  totalCount,
  error,
  onSearchTextChange,
  onAppChange,
  onDateFromChange,
  onDateToChange,
  onResetFilters,
  onLoadMore,
}) => {
  return (
    <div className={styles.screen}>
      <FiltersPanel
        filters={filters}
        inputSearchText={inputSearchText}
        onSearchTextChange={onSearchTextChange}
        onAppChange={onAppChange}
        onDateFromChange={onDateFromChange}
        onDateToChange={onDateToChange}
        onReset={onResetFilters}
      />
      <EventList
        events={events}
        isLoading={isLoading}
        hasMore={hasMore}
        totalCount={totalCount}
        onLoadMore={onLoadMore}
        error={error}
      />
    </div>
  );
};
