import { useId, useLayoutEffect } from "react";

import { AsChild } from "@/AsChild/AsChild";
import { useFieldInternal } from "./contexts";

export interface FieldDescriptionProps extends Omit<
  React.ComponentProps<"p">,
  "id" | "children"
> {
  children: React.ReactNode;
  asChild?: boolean;
}

export function FieldDescription({
  children,
  asChild = false,
  ...rest
}: Readonly<FieldDescriptionProps>) {
  const id = useId();
  const { isDisabled, isInvalid, isReadOnly, isRequired, setDescriptionId } =
    useFieldInternal();

  useLayoutEffect(() => {
    setDescriptionId(id);

    return () => setDescriptionId(undefined);
  }, [id, setDescriptionId]);

  const Component = asChild ? AsChild : "p";

  return (
    <Component
      {...rest}
      id={id}
      data-disabled={isDisabled || undefined}
      data-invalid={isInvalid || undefined}
      data-readonly={isReadOnly || undefined}
      data-required={isRequired || undefined}
    >
      {children}
    </Component>
  );
}
