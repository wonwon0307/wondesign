import { useCheckboxInternal } from "./contexts";

export interface CheckboxHiddenInputProps {
  name: string;
  value?: string;
  form?: string;
  buttonRef: React.RefObject<HTMLButtonElement | null>;
}

export function CheckboxHiddenInput({
  name,
  value,
  form,
  buttonRef,
}: Readonly<CheckboxHiddenInputProps>) {
  const { isChecked, isDisabled, isRequired } = useCheckboxInternal();

  const handleInvalid = (event: React.InvalidEvent<HTMLInputElement>) => {
    event.preventDefault();
    buttonRef.current?.focus();
  };

  return (
    <input
      type="checkbox"
      hidden
      name={name}
      value={value}
      form={form}
      checked={isChecked}
      disabled={isDisabled}
      required={isRequired}
      readOnly
      onInvalid={handleInvalid}
    />
  );
}
