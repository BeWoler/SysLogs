import type { FC } from 'react';
import { dictionary } from '../../../dictionary';
import { Input } from '../shared';
import type { TTextFilterProps } from './types';

export const TextFilter: FC<TTextFilterProps> = ({
  value,
  onChange,
  placeholder,
}) => {
  return (
    <Input
      id="search-text"
      label={dictionary.filters.searchText.label}
      value={value}
      onChange={onChange}
      placeholder={placeholder || dictionary.filters.searchText.placeholder}
      type="text"
    />
  );
};
