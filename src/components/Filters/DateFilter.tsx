import type { FC } from 'react';
import { dictionary } from '../../../dictionary';
import { DateInput } from '../shared';
import styles from './styles/Filters.module.css';
import type { TDateFilterProps } from './types';

export const DateFilter: FC<TDateFilterProps> = ({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
}) => {
  return (
    <div className={styles.dateFilter}>
      <div className={styles.dateRange}>
        <DateInput
          id="date-from"
          label={dictionary.filters.date.from}
          value={dateFrom}
          onChange={onDateFromChange}
          max={dateTo}
        />
        <DateInput
          id="date-to"
          label={dictionary.filters.date.to}
          value={dateTo}
          onChange={onDateToChange}
          min={dateFrom}
        />
      </div>
    </div>
  );
};
