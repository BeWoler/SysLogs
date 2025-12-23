import type { ChangeEvent, FC } from 'react';
import { Label } from '../';
import styles from './styles/Input.module.css';
import type { TInputProps } from './types';

export const Input: FC<TInputProps> = ({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  error,
  disabled,
  className,
}) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const inputClass =
    `${styles.input} ${error ? styles.inputError : ''} ${className || ''}`.trim();

  return (
    <div className={styles.inputWrapper}>
      {label && <Label htmlFor={id}>{label}</Label>}
      <input
        id={id}
        type={type}
        className={inputClass}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <span id={`${id}-error`} className={styles.errorMessage} role="alert">
          {error}
        </span>
      )}
    </div>
  );
};
