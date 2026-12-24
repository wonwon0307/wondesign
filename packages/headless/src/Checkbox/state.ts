import { useState } from "react";

export type CheckboxStatus = "checked" | "unchecked" | "indeterminate";

export interface CheckboxOptions {
  controlledChecked?: boolean;
  onCheckedChange?: (isChecked: boolean) => void;
  defaultChecked?: boolean;
  indeterminate?: boolean;
}

export function useCheckboxState({
  controlledChecked,
  onCheckedChange,
  defaultChecked = false,
  indeterminate = false,
}: Readonly<CheckboxOptions>) {
  const [checked, setChecked] = useState(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const isChecked = isControlled ? controlledChecked : checked;

  const handleCheckedChange = (newChecked: boolean) => {
    setChecked(newChecked);
    onCheckedChange?.(newChecked);
  };

  const toggleChecked = () => {
    if (indeterminate) {
      handleCheckedChange(true);
      return;
    }
    if (isChecked === true) {
      handleCheckedChange(false);
    } else {
      handleCheckedChange(true);
    }
  };

  const checkedState = isChecked ? "checked" : "unchecked";
  const status: CheckboxStatus = indeterminate ? "indeterminate" : checkedState;

  return {
    isChecked,
    status,
    toggleChecked,
  };
}
