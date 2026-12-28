/* eslint-disable @typescript-eslint/no-explicit-any */
// For Generic Types
import { createContext, useContext } from "react";

import { ListboxContext, type ListboxContextType } from "./listbox";

type MultiListboxContextType<T> = {
  selected: T[];
  value: string[];
  selectMany: (next: T[]) => void;
};

export const MultiListboxContext =
  createContext<MultiListboxContextType<any> | null>(null);

export function useMultiListbox<T>() {
  const listboxContext = useContext(ListboxContext);
  const context = useContext(MultiListboxContext);

  if (!context || !listboxContext) {
    throw new Error(
      "[WonDesign Headless] useMultiListbox() must be used inside a MultiListbox Provider.",
    );
  }

  const {
    isSelected,
    select,
    clear,
    isDisabled,
    isInvalid,
    isReadOnly,
    isRequired,
  } = listboxContext as ListboxContextType<T>;
  const { selected, value, selectMany } = context as MultiListboxContextType<T>;

  return {
    selected,
    value,
    selectOne: select,
    selectMany,
    isSelected,
    clear,
    isDisabled,
    isInvalid,
    isReadOnly,
    isRequired,
  };
}
