import { AsChild } from "@/AsChild/AsChild";
import { useFieldInternal } from "./contexts";

export interface FieldLabelProps extends Omit<
  React.ComponentProps<"label">,
  "id" | "children" | "htmlFor"
> {
  children: React.ReactNode;
  asChild?: boolean;
}

export function FieldLabel({
  children,
  asChild = false,
  ...rest
}: Readonly<FieldLabelProps>) {
  const { isDisabled, isInvalid, isReadOnly, isRequired, controlId, labelId } =
    useFieldInternal();

  const Component = asChild ? AsChild : "label";

  return (
    <Component
      {...rest}
      htmlFor={controlId}
      id={labelId}
      data-disabled={isDisabled || undefined}
      data-invalid={isInvalid || undefined}
      data-readonly={isReadOnly || undefined}
      data-required={isRequired || undefined}
    >
      {children}
    </Component>
  );
}
