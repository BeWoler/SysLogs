import { type FC, useCallback } from 'react';
import { Virtuoso } from 'react-virtuoso';
import { dictionary } from '../../../dictionary';
import { LoadingIndicator } from '../shared';
import { EventItem } from './EventItem';
import styles from './styles/EventList.module.css';
import type { TEventListProps } from './types';

export const EventList: FC<TEventListProps> = ({
  events,
  isLoading,
  hasMore,
  totalCount,
  onLoadMore,
  error,
}) => {
  const handleEndReached = useCallback(() => {
    if (hasMore && !isLoading) {
      onLoadMore();
    }
  }, [hasMore, isLoading, onLoadMore]);

  if (error) {
    return (
      <div className={styles.eventListError}>
        <div className={styles.errorMessage}>
          <span className={styles.errorIcon}>⚠️</span>
          <span>{error}</span>
        </div>
      </div>
    );
  }

  if (events.length === 0 && !isLoading) {
    return (
      <div className={styles.eventListEmpty}>
        <div className={styles.emptyMessage}>
          <span className={styles.emptyIcon}>📋</span>
          <span>{dictionary.events.notFound}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.eventListContainer}>
      {totalCount > 0 && (
        <div className={styles.eventListHeader}>
          <span className={styles.eventCount}>
            {dictionary.events.found.replace('{count}', String(totalCount))}
          </span>
        </div>
      )}
      <div className={styles.eventList}>
        <Virtuoso
          totalCount={events.length}
          itemContent={(index) => <EventItem event={events[index]} />}
          endReached={handleEndReached}
          style={{ height: '600px' }}
          components={{
            Footer: () => {
              if (!isLoading) return null;
              return (
                <div className={styles.eventListFooter}>
                  <LoadingIndicator />
                </div>
              );
            },
          }}
        />
      </div>
      {!hasMore && events.length > 0 && (
        <div className={styles.eventListEnd}>
          <span>{dictionary.events.allLoaded}</span>
        </div>
      )}
    </div>
  );
};
