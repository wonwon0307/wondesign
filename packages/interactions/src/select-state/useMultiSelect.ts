import { useCallback, useMemo, useState } from "react";

import type { UseMultiSelectOptions, UseMultiSelectReturn } from "./types";

function defaultToValue<T = string>(item: T): string {
  if (typeof item !== "string") {
    throw new TypeError(
      "[WonDesign Interactions] Provide a toValue() function for non-string items.",
    );
  }
  return item;
}

export function useMultiSelect<T = string>({
  selected: controlledSelected,
  onSelectedChange,
  defaultSelected = [],
  toValue = defaultToValue,
}: UseMultiSelectOptions<T> = {}): UseMultiSelectReturn<T> {
  const [inner, setInner] = useState<T[]>(defaultSelected);
  const isControlled = controlledSelected !== undefined;
  const finalSelected = isControlled ? controlledSelected : inner;

  const value = useMemo(
    () => finalSelected.map(toValue),
    [finalSelected, toValue],
  );

  const selectOne = useCallback(
    (next: T) => {
      const nextValue = toValue(next);
      const nextSelected = finalSelected.some(
        (item) => toValue(item) === nextValue,
      )
        ? finalSelected.filter((item) => toValue(item) !== nextValue)
        : [...finalSelected, next];

      setInner(nextSelected);
      onSelectedChange?.(nextSelected);
    },
    [finalSelected, onSelectedChange, toValue],
  );

  const selectMany = useCallback(
    (next: T[]) => {
      if (next.length === 0) return;

      // 전부 체크가 돼있으면, deselect
      // 하나라도 체크가 안돼있으면, 전부 select
      const nextValues = next.map(toValue);
      const allSelected = nextValues.every((val) =>
        finalSelected.some((item) => toValue(item) === val),
      );

      if (allSelected) {
        const nextSelected = finalSelected.filter(
          (item) => !nextValues.includes(toValue(item)),
        );
        setInner(nextSelected);
        onSelectedChange?.(nextSelected);
      } else {
        const nextSelected = [
          ...finalSelected,
          ...next.filter(
            (item) =>
              !finalSelected.some(
                (selectedItem) => toValue(selectedItem) === toValue(item),
              ),
          ),
        ];
        setInner(nextSelected);
        onSelectedChange?.(nextSelected);
      }
    },
    [finalSelected, onSelectedChange, toValue],
  );

  const clear = useCallback(() => {
    if (finalSelected.length === 0) return;

    setInner([]);
    onSelectedChange?.([]);
  }, [finalSelected, onSelectedChange]);

  const isSelected = useCallback(
    (item: T) => value.includes(toValue(item)),
    [value, toValue],
  );

  return {
    selected: finalSelected,
    value,
    isSelected,
    selectOne,
    selectMany,
    clear,
  };
}
