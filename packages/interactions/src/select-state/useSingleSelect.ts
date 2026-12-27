import { useCallback, useState } from "react";

import type { UseSingleSelectOptions, UseSingleSelectReturn } from "./types";

function defaultToValue<T = string>(item: T): string {
  if (typeof item !== "string") {
    throw new TypeError(
      "[WonDesign Interactions] Provide a toValue() function for non-string items.",
    );
  }

  return item;
}

export function useSingleSelect<T = string>({
  selected,
  onSelectedChange,
  defaultSelected = null,
  allowDeselect = false,
  toValue = defaultToValue,
}: UseSingleSelectOptions<T> = {}): UseSingleSelectReturn<T> {
  const [inner, setInner] = useState<T | null>(defaultSelected);
  const isControlled = selected !== undefined;
  const finalSelected = isControlled ? selected : inner;
  const value = finalSelected === null ? null : toValue(finalSelected);

  const clear = useCallback(() => {
    if (allowDeselect && finalSelected !== null) {
      setInner(null);
      onSelectedChange?.(null);
    }
  }, [finalSelected, allowDeselect, onSelectedChange]);

  const select = useCallback(
    (next: T | null) => {
      if (next === null) {
        clear();
        return;
      }

      if (toValue(next) === value) {
        if (allowDeselect) clear();
        return;
      }

      setInner(next);
      onSelectedChange?.(next);
    },
    [value, allowDeselect, onSelectedChange, toValue, clear],
  );

  const isSelected = useCallback(
    (item: T) => value === toValue(item),
    [value, toValue],
  );

  return {
    selected: finalSelected,
    value,
    isSelected,
    select,
    clear,
  };
}
