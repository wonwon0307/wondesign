import { AsChild } from "@/AsChild/AsChild";
import { useCheckboxInternal } from "./contexts";

export interface CheckboxButtonProps extends Omit<
  React.ComponentProps<"button">,
  | "children"
  | "type"
  | "role"
  | "name"
  | "value"
  | "form"
  | "defaultChecked"
  | "disabled"
  | "aria-checked"
  | "aria-disabled"
> {
  children: React.ReactNode;
  asChild?: boolean;
}

export function CheckboxButton({
  children,
  asChild = false,
  onClick,
  onKeyDown,
  ...rest
}: Readonly<CheckboxButtonProps>) {
  const {
    isDisabled,
    isInvalid,
    isRequired,
    isReadOnly,
    isChecked,
    indeterminate,
    status,
    toggle,
  } = useCheckboxInternal();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (isDisabled || isReadOnly) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onClick?.(event);
    if (!event.defaultPrevented) toggle();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const isActivationKey = event.key === " " || event.key === "Enter";

    if ((isDisabled || isReadOnly) && isActivationKey) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
    }

    onKeyDown?.(event);
  };

  const checkedState = isChecked ? "true" : "false";
  const ariaChecked = indeterminate ? "mixed" : checkedState;

  const Component = asChild ? AsChild : "button";

  return (
    <Component
      {...rest}
      type="button"
      role="checkbox"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      aria-checked={ariaChecked}
      aria-disabled={isDisabled || undefined}
      aria-invalid={isInvalid || undefined}
      aria-required={isRequired || undefined}
      aria-readonly={isReadOnly || undefined}
      data-state={status}
      data-disabled={isDisabled || undefined}
      data-readonly={isReadOnly || undefined}
      data-invalid={isInvalid || undefined}
      data-required={isRequired || undefined}
    >
      {children}
    </Component>
  );
}
