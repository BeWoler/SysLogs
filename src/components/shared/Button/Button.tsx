import type { FC } from 'react';
import styles from './styles/Button.module.css';
import type { TButtonProps } from './types';

export const Button: FC<TButtonProps> = ({
  children,
  onClick,
  type = 'button',
  variant = 'secondary',
  disabled,
  className,
}) => {
  const buttonClass = `${styles.button} ${
    variant === 'primary'
      ? styles.buttonPrimary
      : variant === 'danger'
        ? styles.buttonDanger
        : styles.buttonSecondary
  } ${className || ''}`.trim();

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
