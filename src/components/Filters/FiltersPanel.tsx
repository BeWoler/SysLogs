import type { FC } from 'react';
import { dictionary } from '../../../dictionary';
import { AVAILABLE_APPS } from '../../config';
import { Button } from '../shared';
import { AppFilter } from './AppFilter';
import { DateFilter } from './DateFilter';
import styles from './styles/Filters.module.css';
import { TextFilter } from './TextFilter';
import type { TFiltersPanelProps } from './types';

export const FiltersPanel: FC<TFiltersPanelProps> = ({
  filters,
  inputSearchText,
  onSearchTextChange,
  onAppChange,
  onDateFromChange,
  onDateToChange,
  onReset,
}) => {
  const hasActiveFilters =
    filters.searchText || filters.app || filters.dateFrom || filters.dateTo;

  return (
    <div className={styles.filtersPanel}>
      <div className={styles.filtersHeader}>
        <h2 className={styles.filtersTitle}>{dictionary.filters.title}</h2>
        {hasActiveFilters && (
          <Button type="button" onClick={onReset}>
            {dictionary.filters.reset}
          </Button>
        )}
      </div>
      <div className={styles.filtersContent}>
        <TextFilter value={inputSearchText} onChange={onSearchTextChange} />
        <AppFilter
          value={filters.app}
          onChange={onAppChange}
          availableApps={AVAILABLE_APPS}
        />
        <DateFilter
          dateFrom={filters.dateFrom}
          dateTo={filters.dateTo}
          onDateFromChange={onDateFromChange}
          onDateToChange={onDateToChange}
        />
      </div>
    </div>
  );
};
