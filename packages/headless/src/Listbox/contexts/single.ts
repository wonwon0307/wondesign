/* eslint-disable @typescript-eslint/no-explicit-any */
// For Generic Types
import { createContext, useContext } from "react";

import { ListboxContext, type ListboxContextType } from "./listbox";

type SingleListboxContextType<T> = {
  selected: T | null;
  value: string | null;
};

export const SingleListboxContext =
  createContext<SingleListboxContextType<any> | null>(null);

export function useSingleListbox<T>() {
  const listboxContext = useContext(ListboxContext);
  const context = useContext(SingleListboxContext);

  if (!context || !listboxContext) {
    throw new Error(
      "[WonDesign Headless] useSingleListbox() must be used inside a SingleListbox Provider.",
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
  const { selected, value } = context as SingleListboxContextType<T>;

  return {
    selected,
    value,
    isSelected,
    select,
    clear,
    isDisabled,
    isInvalid,
    isReadOnly,
    isRequired,
  };
}
