import { type FC, memo } from 'react';
import { dictionary } from '../../../dictionary';
import type { TSysLogEvent } from '../../types/sysLog';
import styles from './styles/EventItem.module.css';
import type { TEventItemProps } from './types';

const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('ru-RU', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
};

const getTypeLabel = (type: TSysLogEvent['type']): string => {
  return dictionary.events.types[type];
};

export const EventItem: FC<TEventItemProps> = memo(({ event }) => {
  const itemClass = `${styles.eventItem} ${
    event.type === 'error'
      ? styles.eventItemError
      : event.type === 'warning'
        ? styles.eventItemWarning
        : styles.eventItemInfo
  }`;

  const typeClass = `${styles.eventItemType} ${
    event.type === 'error'
      ? styles.eventItemTypeError
      : event.type === 'warning'
        ? styles.eventItemTypeWarning
        : styles.eventItemTypeInfo
  }`;

  return (
    <div className={itemClass}>
      <div className={styles.eventItemHeader}>
        <span className={typeClass}>{getTypeLabel(event.type)}</span>
        <span className={styles.eventItemDate}>{formatDate(event.date)}</span>
      </div>
      <div className={styles.eventItemBody}>
        <div className={styles.eventItemApp}>{event.app}</div>
        <div className={styles.eventItemMessage}>{event.message}</div>
      </div>
    </div>
  );
});

EventItem.displayName = 'EventItem';
