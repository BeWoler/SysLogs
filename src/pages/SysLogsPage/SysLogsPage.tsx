import type { FC } from 'react';
import { dictionary } from '../../../dictionary';
import { useEventFilters, useInfiniteScroll } from '../../hooks';
import { SysLogsScreen } from '../../screens';
import styles from './styles/SysLogsPage.module.css';

export const SysLogsPage: FC = () => {
  const filters = useEventFilters();
  const { events, isLoading, error, hasMore, totalCount, loadMore } =
    useInfiniteScroll(filters.filters);

  return (
    <div className={styles.page}>
      <div className={styles.pageContainer}>
        <header className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>{dictionary.app.title}</h1>
          <p className={styles.pageSubtitle}>{dictionary.app.subtitle}</p>
        </header>
        <main className={styles.pageMain}>
          <SysLogsScreen
            filters={filters.filters}
            inputSearchText={filters.inputSearchText}
            events={events}
            isLoading={isLoading}
            hasMore={hasMore}
            totalCount={totalCount}
            error={error}
            onSearchTextChange={filters.updateSearchText}
            onAppChange={filters.updateApp}
            onDateFromChange={filters.updateDateFrom}
            onDateToChange={filters.updateDateTo}
            onResetFilters={filters.resetFilters}
            onLoadMore={loadMore}
          />
        </main>
      </div>
    </div>
  );
};
