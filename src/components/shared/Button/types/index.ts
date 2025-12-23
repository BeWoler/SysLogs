export type TButtonVariant = 'primary' | 'secondary' | 'danger';

export type TButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: TButtonVariant;
  disabled?: boolean;
  className?: string;
};
