import { useMemo } from "react";
import {
  useMultiSelect,
  type UseMultiSelectOptions,
} from "@wondesign/interactions/select-state";

import { HiddenSelect } from "./HiddenSelect";
import { ListboxContext, type ListboxContextType } from "./contexts/listbox";
import { MultiListboxContext } from "./contexts/multi";
import { useListbox, type UseListboxProps } from "./hooks/useListbox";

export interface MultiListboxProps<T>
  extends UseMultiSelectOptions<T>, UseListboxProps {
  children: React.ReactNode;
  name?: string;
  form?: string;
}

export function MultiListboxProvider<T>({
  children,
  isDisabled = false,
  isInvalid = false,
  isReadOnly = false,
  isRequired = false,
  name,
  form,
  ...selectOptions
}: Readonly<MultiListboxProps<T>>) {
  const { isSelected, selectOne, clear, ...multiValue } =
    useMultiSelect<T>(selectOptions);
  const shared = useListbox({
    isDisabled,
    isInvalid,
    isReadOnly,
    isRequired,
  });

  const sharedValue: ListboxContextType<T> = useMemo(
    () => ({
      ...shared,
      multiple: true,
      isSelected,
      select: selectOne,
      clear,
    }),
    [shared, isSelected, clear, selectOne],
  );

  return (
    <ListboxContext.Provider value={sharedValue}>
      <MultiListboxContext.Provider value={multiValue}>
        {children}
        <HiddenSelect name={name} form={form} />
      </MultiListboxContext.Provider>
    </ListboxContext.Provider>
  );
}
