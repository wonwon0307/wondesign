import { useContext } from "react";

import { FieldContext } from "@/Field/contexts";

export interface InputProps extends Omit<
  React.ComponentProps<"input">,
  | "type"
  | "required"
  | "disabled"
  | "readOnly"
  | "aria-required"
  | "aria-disabled"
  | "aria-readonly"
  | "aria-invalid"
> {
  type?: "text" | "password" | "email" | "url" | "search" | "tel" | "number";
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  isReadOnly?: boolean;
}

export function Input({
  type = "text",
  isDisabled = false,
  isInvalid = false,
  isReadOnly = false,
  isRequired = false,
  id,
  "aria-describedby": ariaDescribedBy,
  ...rest
}: Readonly<InputProps>) {
  const field = useContext(FieldContext);

  const finalIsDisabled = isDisabled || field?.isDisabled || false;
  const finalIsReadOnly = isReadOnly || field?.isReadOnly || false;
  const finalIsInvalid = isInvalid || field?.isInvalid || false;
  const finalIsRequired = isRequired || field?.isRequired || false;

  const finalAriaDescribedBy =
    [ariaDescribedBy, field?.descriptionId, field?.errorId]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <input
      {...rest}
      id={id || field?.controlId}
      type={type}
      disabled={finalIsDisabled}
      readOnly={finalIsReadOnly}
      required={finalIsRequired}
      aria-describedby={finalAriaDescribedBy}
      aria-invalid={finalIsInvalid || undefined}
      data-disabled={finalIsDisabled || undefined}
      data-invalid={finalIsInvalid || undefined}
      data-readonly={finalIsReadOnly || undefined}
      data-required={finalIsRequired || undefined}
    />
  );
}
