import type { FC } from 'react';
import { dictionary } from '../../../dictionary';
import { Select, type TSelectOption } from '../shared';
import type { TAppFilterProps } from './types';

export const AppFilter: FC<TAppFilterProps> = ({
  value,
  onChange,
  availableApps,
}) => {
  const options: TSelectOption[] = [
    { value: '', label: dictionary.filters.app.all },
    ...availableApps.map((app) => ({ value: app, label: app })),
  ];

  return (
    <Select
      id="app"
      label={dictionary.filters.app.label}
      value={value}
      onChange={onChange}
      options={options}
    />
  );
};
