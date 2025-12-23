export type TDateInputProps = {
  id: string;
  label?: string;
  value: Date | null;
  onChange: (value: Date | null) => void;
  min?: Date | null;
  max?: Date | null;
  disabled?: boolean;
  className?: string;
};
