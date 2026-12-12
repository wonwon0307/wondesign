import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

export interface BadgeProps extends Omit<
  React.ComponentProps<"span">,
  "children"
> {
  children: React.ReactNode;
  appearance?: "soft" | "solid" | "outlined";
  color?: string;
  size?: "small" | "medium" | "large";
  shape?: "rounded" | "pill";
  bold?: boolean;
}

export function Badge({
  children,
  appearance = "soft",
  color,
  size = "medium",
  shape = "rounded",
  bold = false,
  className,
  style,
  ...rest
}: Readonly<BadgeProps>) {
  return (
    <span
      {...rest}
      className={clsx(
        styles.badge({ size, bold, shape, appearance }),
        className,
      )}
      style={{
        ...style,
        [vars.color]: color,
      }}
    >
      {children}
    </span>
  );
}
