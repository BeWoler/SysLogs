export type TSelectOption = {
  value: string;
  label: string;
};

export type TSelectProps = {
  id: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: TSelectOption[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
};
