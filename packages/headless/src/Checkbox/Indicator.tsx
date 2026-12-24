import { useMemo, useRef } from "react";
import { usePresence } from "@wondesign/interactions/presence";

import { AsChild } from "@/AsChild/AsChild";
import { mergeRef } from "@/utils";
import { useCheckboxInternal } from "./contexts";

export interface CheckboxIndicatorProps extends Omit<
  React.ComponentProps<"span">,
  "aria-hidden"
> {
  asChild?: boolean;
  keepMounted?: boolean;
}

export function CheckboxIndicator({
  children,
  asChild = false,
  keepMounted = false,
  ref,
  ...rest
}: Readonly<CheckboxIndicatorProps>) {
  const {
    isDisabled,
    isInvalid,
    isRequired,
    isReadOnly,
    isChecked,
    indeterminate,
    status,
  } = useCheckboxInternal();
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const mergedRef = useMemo(() => mergeRef(ref, indicatorRef), [ref]);
  const { isPresent } = usePresence(indicatorRef, isChecked || indeterminate);

  if (!keepMounted && !isPresent) {
    return null;
  }

  const Component = asChild ? AsChild : "span";

  return (
    <Component
      {...rest}
      ref={mergedRef}
      aria-hidden="true"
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
