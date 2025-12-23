import type { FC } from 'react';
import { dictionary } from '../../../../dictionary';
import styles from './styles/LoadingIndicator.module.css';

export const LoadingIndicator: FC = () => {
  return (
    <div className={styles.loadingIndicator}>
      <div className={styles.spinner}></div>
      <span className={styles.loadingText}>{dictionary.loading}</span>
    </div>
  );
};
