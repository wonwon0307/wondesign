import {
  FieldLabel as Label,
  type FieldLabelProps as Props,
} from "@wondesign/headless/Field";
import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

export interface FieldLabelProps extends Props {
  size?: "small" | "medium" | "large";
  maxNumLines?: number;
}

export function FieldLabel({
  children,
  asChild = false,
  size = "medium",
  maxNumLines = 0,
  className,
  style,
  ...rest
}: Readonly<FieldLabelProps>) {
  const clamped = maxNumLines > 0;

  return (
    <Label {...rest} asChild className={className} style={style}>
      {asChild ? (
        children
      ) : (
        <label
          className={clsx(className, styles.label({ size, clamped }))}
          style={{
            ...style,
            [vars.maxNumLines]: maxNumLines,
          }}
        >
          {children}
        </label>
      )}
    </Label>
  );
}
