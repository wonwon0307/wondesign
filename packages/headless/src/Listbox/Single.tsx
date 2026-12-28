import { useMemo } from "react";
import {
  useSingleSelect,
  type UseSingleSelectOptions,
} from "@wondesign/interactions/select-state";

import { HiddenSelect } from "./HiddenSelect";
import { ListboxContext, type ListboxContextType } from "./contexts/listbox";
import { SingleListboxContext } from "./contexts/single";
import { useListbox, type UseListboxProps } from "./hooks/useListbox";

export interface SingleListboxProps<T>
  extends UseSingleSelectOptions<T>, UseListboxProps {
  children: React.ReactNode;
  name?: string;
  form?: string;
}

export function SingleListboxProvider<T>({
  children,
  isDisabled = false,
  isInvalid = false,
  isReadOnly = false,
  isRequired = false,
  name,
  form,
  ...selectOptions
}: Readonly<SingleListboxProps<T>>) {
  const { isSelected, select, clear, ...singleValue } =
    useSingleSelect<T>(selectOptions);
  const shared = useListbox({
    isDisabled,
    isInvalid,
    isReadOnly,
    isRequired,
  });

  const sharedValue: ListboxContextType<T> = useMemo(
    () => ({
      ...shared,
      multiple: false,
      isSelected,
      select,
      clear,
    }),
    [shared, isSelected, clear, select],
  );

  return (
    <ListboxContext.Provider value={sharedValue}>
      <SingleListboxContext.Provider value={singleValue}>
        {children}
        <HiddenSelect name={name} form={form} />
      </SingleListboxContext.Provider>
    </ListboxContext.Provider>
  );
}
