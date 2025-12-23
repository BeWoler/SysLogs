import type { ChangeEvent, FC, KeyboardEvent, MouseEvent } from 'react';
import { useCallback } from 'react';
import { Label } from '../';
import styles from './styles/DateInput.module.css';
import type { TDateInputProps } from './types';

export const DateInput: FC<TDateInputProps> = ({
  id,
  label,
  value,
  onChange,
  min,
  max,
  disabled,
  className,
}) => {
  const formatDateForInput = useCallback((date: Date | null): string => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    onChange(inputValue ? new Date(inputValue) : null);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Tab' && e.key !== 'Escape') {
      e.preventDefault();
    }
  }, []);

  const handleClick = useCallback((e: MouseEvent<HTMLInputElement>) => {
    e.currentTarget.showPicker?.();
  }, []);

  const inputClass = `${styles.dateInput} ${className || ''}`.trim();

  return (
    <div className={styles.dateInputWrapper}>
      {label && (
        <Label htmlFor={id} size="small">
          {label}
        </Label>
      )}
      <input
        id={id}
        type="date"
        className={inputClass}
        value={formatDateForInput(value)}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onClick={handleClick}
        min={min ? formatDateForInput(min) : undefined}
        max={max ? formatDateForInput(max) : undefined}
        disabled={disabled}
      />
    </div>
  );
};
