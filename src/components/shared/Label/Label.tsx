import type { FC } from 'react';
import styles from './styles/Label.module.css';
import type { TLabelProps } from './types';

type TLabelPropsWithSize = TLabelProps & {
  size?: 'default' | 'small';
};

export const Label: FC<TLabelPropsWithSize> = ({
  htmlFor,
  children,
  className,
  size = 'default',
}) => {
  const labelClass =
    `${styles.label} ${size === 'small' ? styles.labelSmall : ''} ${className || ''}`.trim();

  return (
    <label htmlFor={htmlFor} className={labelClass}>
      {children}
    </label>
  );
};
