import { useContext, useMemo, useRef } from "react";

import { FieldContext } from "@/Field/contexts";
import { mergeRef } from "@/utils";
import { CheckboxButton } from "./Button";
import { CheckboxHiddenInput } from "./HiddenInput";
import { CheckboxContext } from "./contexts";
import { useCheckboxState } from "./state";

export interface CheckboxRootProps extends Omit<
  React.ComponentProps<"button">,
  | "children"
  | "type"
  | "role"
  | "value"
  | "defaultChecked"
  | "disabled"
  | "aria-checked"
  | "aria-disabled"
> {
  children: React.ReactNode;
  asChild?: boolean;
  isChecked?: boolean;
  onCheckedChange?: (isChecked: boolean) => void;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  isReadOnly?: boolean;
  value?: string;
}

export function CheckboxRoot({
  children,
  isChecked: controlledChecked,
  onCheckedChange,
  defaultChecked = false,
  indeterminate = false,
  isDisabled = false,
  isInvalid = false,
  isRequired = false,
  isReadOnly = false,
  id,
  name,
  value,
  form,
  ref,
  "aria-describedby": ariaDescribedBy,
  ...rest
}: Readonly<CheckboxRootProps>) {
  const field = useContext(FieldContext);
  const { isChecked, status, toggleChecked } = useCheckboxState({
    controlledChecked,
    onCheckedChange,
    defaultChecked,
    indeterminate,
  });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const mergedRef = useMemo(() => mergeRef(ref, buttonRef), [ref]);

  const finalIsDisabled = isDisabled || field?.isDisabled || false;
  const finalIsReadOnly = isReadOnly || field?.isReadOnly || false;
  const finalIsInvalid = isInvalid || field?.isInvalid || false;
  const finalIsRequired = isRequired || field?.isRequired || false;

  const contextValue = useMemo(
    () => ({
      isChecked,
      status,
      indeterminate,
      toggle: toggleChecked,
      isDisabled: finalIsDisabled,
      isReadOnly: finalIsReadOnly,
      isInvalid: finalIsInvalid,
      isRequired: finalIsRequired,
    }),
    [
      isChecked,
      status,
      indeterminate,
      toggleChecked,
      finalIsDisabled,
      finalIsReadOnly,
      finalIsInvalid,
      finalIsRequired,
    ],
  );

  const finalId = id || field?.controlId;
  const finalAriaDescribedBy =
    [ariaDescribedBy, field?.descriptionId, field?.errorId]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <CheckboxContext.Provider value={contextValue}>
      <CheckboxButton
        {...rest}
        ref={mergedRef}
        id={finalId}
        aria-describedby={finalAriaDescribedBy}
      >
        {children}
      </CheckboxButton>
      {name && (
        <CheckboxHiddenInput
          name={name}
          value={value}
          form={form}
          buttonRef={buttonRef}
        />
      )}
    </CheckboxContext.Provider>
  );
}
