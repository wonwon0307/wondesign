import { clsx } from "clsx";

import { CheckboxRoot, type CheckboxRootProps } from "./Root";
import { CheckboxIndicator } from "./Indicator";
import { styles } from "./styles.css";

export type CheckboxProps = Omit<CheckboxRootProps, "children" | "asChild"> & {
  size?: "small" | "medium" | "large";
  color?: string;
} & (
    | {
        label: string;
        "aria-label"?: string;
      }
    | {
        label?: never;
        "aria-label": string;
      }
  );

export function Checkbox({
  label,
  size,
  color,
  className,
  ...rest
}: Readonly<CheckboxProps>) {
  return (
    <CheckboxRoot {...rest} className={clsx(styles.checkbox, className)}>
      <CheckboxIndicator size={size} color={color} />
      {label}
    </CheckboxRoot>
  );
}
