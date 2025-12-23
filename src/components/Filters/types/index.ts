import type { TEventFilters } from '../../../hooks/types';

export type TAppFilterProps = {
  value: string;
  onChange: (value: string) => void;
  availableApps: string[];
};

export type TDateFilterProps = {
  dateFrom: Date | null;
  dateTo: Date | null;
  onDateFromChange: (date: Date | null) => void;
  onDateToChange: (date: Date | null) => void;
};

export type TTextFilterProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export type TFiltersPanelProps = {
  filters: TEventFilters;
  inputSearchText: string;
  onSearchTextChange: (value: string) => void;
  onAppChange: (value: string) => void;
  onDateFromChange: (date: Date | null) => void;
  onDateToChange: (date: Date | null) => void;
  onReset: () => void;
};
