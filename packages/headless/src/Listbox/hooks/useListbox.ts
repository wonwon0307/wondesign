import { useContext, useId, useMemo, useRef, useState } from "react";

import { FieldContext } from "@/Field/contexts";

export interface UseListboxProps {
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  isInvalid?: boolean;
}

export function useListbox({
  isDisabled = false,
  isInvalid = false,
  isReadOnly = false,
  isRequired = false,
}: UseListboxProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const listRef = useRef<HTMLElement>(null);
  const scopeKey = useId();

  const field = useContext(FieldContext);
  const finalIsDisabled = isDisabled || field?.isDisabled || false;
  const finalIsReadOnly = isReadOnly || field?.isReadOnly || false;
  const finalIsInvalid = isInvalid || field?.isInvalid || false;
  const finalIsRequired = isRequired || field?.isRequired || false;

  const sharedValue = useMemo(
    () => ({
      contentId: field?.controlId,
      labelId: field?.labelId,
      descriptionId: field?.descriptionId,
      errorId: field?.errorId,
      isDisabled: finalIsDisabled,
      isReadOnly: finalIsReadOnly,
      isInvalid: finalIsInvalid,
      isRequired: finalIsRequired,
      activeId,
      setActiveId,
      listRef,
      scopeKey,
    }),
    [
      field?.controlId,
      field?.labelId,
      field?.descriptionId,
      field?.errorId,
      finalIsDisabled,
      finalIsReadOnly,
      finalIsInvalid,
      finalIsRequired,
      activeId,
      scopeKey,
    ],
  );

  return sharedValue;
}
