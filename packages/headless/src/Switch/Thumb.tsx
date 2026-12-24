import { AsChild } from "@/AsChild/AsChild";
import { useSwitch } from "./contexts";

export interface SwitchThumbProps extends Omit<
  React.ComponentProps<"span">,
  "aria-hidden"
> {
  asChild?: boolean;
}

export function SwitchThumb({
  children,
  asChild = false,
  ...rest
}: Readonly<SwitchThumbProps>) {
  const { isChecked, isDisabled, isReadOnly } = useSwitch();

  const Component = asChild ? AsChild : "span";

  return (
    <Component
      {...rest}
      aria-hidden="true"
      data-state={isChecked ? "checked" : "unchecked"}
      data-disabled={isDisabled || undefined}
      data-readonly={isReadOnly || undefined}
    >
      {children}
    </Component>
  );
}
