import type { ChangeEvent, FC } from 'react';
import { Label } from '../';
import styles from './styles/Select.module.css';
import type { TSelectProps } from './types';

export const Select: FC<TSelectProps> = ({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled,
  className,
}) => {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };

  const selectClass = `${styles.select} ${className || ''}`.trim();

  return (
    <div className={styles.selectWrapper}>
      {label && <Label htmlFor={id}>{label}</Label>}
      <select
        id={id}
        className={selectClass}
        value={value}
        onChange={handleChange}
        disabled={disabled}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
