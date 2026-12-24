import { useCallback, useState } from "react";

interface SwitchOptions {
  controlledChecked?: boolean;
  onCheckedChange?: (isChecked: boolean) => void;
  defaultChecked?: boolean;
}

export function useSwitchState({
  controlledChecked,
  onCheckedChange,
  defaultChecked = false,
}: SwitchOptions) {
  const [internalChecked, setInternalChecked] =
    useState<boolean>(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const isChecked = isControlled ? controlledChecked : internalChecked;

  const toggleChecked = useCallback(() => {
    if (isChecked) {
      setInternalChecked(false);
      onCheckedChange?.(false);
    } else {
      setInternalChecked(true);
      onCheckedChange?.(true);
    }
  }, [isChecked, onCheckedChange]);

  return {
    isChecked,
    toggle: toggleChecked,
  };
}
