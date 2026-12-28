/* eslint-disable @typescript-eslint/no-explicit-any */
// For Generic Types
import { createContext, useContext } from "react";

export type ListboxContextType<T> = {
  multiple: boolean;
  isSelected: (item: T) => boolean;
  select: (next: T) => void;
  clear: () => void;
  isDisabled: boolean;
  isInvalid: boolean;
  isReadOnly: boolean;
  isRequired: boolean;

  // ids
  contentId: string | undefined;
  labelId: string | undefined;
  descriptionId: string | undefined;
  errorId: string | undefined;
  activeId: string | null;
  setActiveId: (id: string | null) => void;

  // refs
  listRef: React.RefObject<HTMLElement | null>;

  // extras
  scopeKey: string;
};

export const ListboxContext = createContext<ListboxContextType<any> | null>(
  null,
);
export const ContentContext = createContext<string | null>(null);

export function useListboxInternal<T>() {
  const context = useContext(ListboxContext);

  if (!context) {
    throw new Error(
      "[WonDesign Headless] Listbox components must be used inside a Listbox Provider.",
    );
  }

  return context as ListboxContextType<T>;
}
