import { useId, useLayoutEffect } from "react";

import { AsChild } from "@/AsChild/AsChild";
import { useFieldInternal } from "./contexts";

export interface FieldErrorProps extends Omit<
  React.ComponentProps<"p">,
  "id" | "children" | "role" | "aria-live"
> {
  children: React.ReactNode;
  asChild?: boolean;
}

export function FieldError({
  children,
  asChild = false,
  ...rest
}: Readonly<FieldErrorProps>) {
  const id = useId();
  const { isDisabled, isInvalid, isReadOnly, isRequired, setErrorId } =
    useFieldInternal();

  useLayoutEffect(() => {
    setErrorId(id);

    return () => setErrorId(undefined);
  }, [id, setErrorId]);

  const Component = asChild ? AsChild : "p";

  return (
    <Component
      {...rest}
      id={id}
      role="alert"
      data-disabled={isDisabled || undefined}
      data-invalid={isInvalid || undefined}
      data-readonly={isReadOnly || undefined}
      data-required={isRequired || undefined}
    >
      {children}
    </Component>
  );
}
