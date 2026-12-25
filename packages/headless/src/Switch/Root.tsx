import { useContext, useMemo } from "react";

import { AsChild } from "@/AsChild/AsChild";
import { FieldContext } from "@/Field/contexts";
import { SwitchContext } from "./contexts";
import { useSwitchState } from "./state";

export interface SwitchRootProps extends Omit<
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
  isDisabled?: boolean;
  isReadOnly?: boolean;
  value?: string;
}

export function SwitchRoot({
  children,
  asChild = false,
  isChecked: controlledChecked,
  onCheckedChange,
  defaultChecked = false,
  isDisabled = false,
  isReadOnly = false,
  onClick,
  onKeyDown,
  id,
  name,
  value,
  form,
  "aria-describedby": ariaDescribedBy,
  ...rest
}: Readonly<SwitchRootProps>) {
  const field = useContext(FieldContext);
  const { isChecked, toggle } = useSwitchState({
    controlledChecked,
    onCheckedChange,
    defaultChecked,
  });

  const finalIsDisabled = isDisabled || field?.isDisabled || false;
  const finalIsReadOnly = isReadOnly || field?.isReadOnly || false;

  const ctxValue = useMemo(
    () => ({
      isChecked,
      toggle,
      isDisabled: finalIsDisabled,
      isReadOnly: finalIsReadOnly,
    }),
    [isChecked, toggle, finalIsDisabled, finalIsReadOnly],
  );

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (finalIsDisabled || finalIsReadOnly) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onClick?.(event);
    if (!event.defaultPrevented) toggle();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const isActivationKey = event.key === " " || event.key === "Enter";

    if ((finalIsDisabled || finalIsReadOnly) && isActivationKey) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
    }

    onKeyDown?.(event);
  };

  const Component = asChild ? AsChild : "button";
  const finalId = id || field?.controlId;
  const finalAriaDescribedBy =
    [ariaDescribedBy, field?.descriptionId, field?.errorId]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <SwitchContext.Provider value={ctxValue}>
      <Component
        {...rest}
        id={finalId}
        type="button"
        role="switch"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        aria-checked={isChecked}
        aria-disabled={finalIsDisabled || undefined}
        aria-readonly={finalIsReadOnly || undefined}
        aria-describedby={finalAriaDescribedBy}
        data-state={isChecked ? "checked" : "unchecked"}
        data-disabled={finalIsDisabled || undefined}
        data-readonly={finalIsReadOnly || undefined}
      >
        {children}
      </Component>
      {name && (
        <input
          type="checkbox"
          hidden
          name={name}
          value={value}
          form={form}
          checked={isChecked}
          disabled={finalIsDisabled}
          readOnly
        />
      )}
    </SwitchContext.Provider>
  );
}
