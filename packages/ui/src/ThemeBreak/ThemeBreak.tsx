import { tokens } from "@wondesign/tokens";
import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

export interface ThemeBreakProps extends Omit<
  React.ComponentProps<"hr">,
  "children"
> {
  appearance?: "solid" | "dashed" | "dotted";
  color?: string;
  bold?: boolean;
  width?: string | number;
}

function toLength(value?: string | number) {
  return typeof value === "number" ? `${value}px` : value;
}

export function ThemeBreak({
  appearance = "solid",
  color = tokens.colors.border,
  bold = false,
  width = "100%",
  className,
  style,
  ...rest
}: Readonly<ThemeBreakProps>) {
  const line = `${bold ? "2px" : "1px"} ${appearance} ${color}`;

  return (
    <hr
      {...rest}
      className={clsx(styles.rule, className)}
      style={{
        ...style,
        [vars.line]: line,
        [vars.width]: toLength(width),
      }}
    />
  );
}
