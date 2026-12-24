import {
  CheckboxIndicator as Indicator,
  useCheckbox,
  type CheckboxIndicatorProps as Props,
} from "@wondesign/headless/Checkbox";
import { AppIcon } from "@wondesign/icons";
import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

export interface CheckboxIndicatorProps extends Props {
  size?: "small" | "medium" | "large";
  color?: string;
}

export function CheckboxIndicator({
  children,
  asChild = false,
  size = "medium",
  color,
  className,
  style,
  ...rest
}: Readonly<CheckboxIndicatorProps>) {
  const { status, indeterminate } = useCheckbox();

  if (children) {
    return (
      <Indicator
        {...rest}
        asChild={asChild}
        className={className}
        style={style}
      >
        {children}
      </Indicator>
    );
  }

  return (
    <Indicator
      {...rest}
      keepMounted
      className={clsx(styles.indicator({ size }), className)}
      style={{ ...style, [vars.color]: color }}
    >
      {status === "unchecked" ? null : (
        <AppIcon icon={indeterminate ? "minus" : "check"} size="100%" />
      )}
    </Indicator>
  );
}
