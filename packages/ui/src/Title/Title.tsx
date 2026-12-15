import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

type TagOptions = Pick<
  React.JSX.IntrinsicElements,
  "h2" | "h3" | "h4" | "p" | "span" | "div" | "dt"
>;

export interface TitleProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  as?: keyof TagOptions;
  ref?: React.Ref<HTMLElement>;
  size?: "small" | "medium" | "large";
  weight?: "medium" | "semibold" | "bold";
  tone?: "default" | "primary" | "inverted" | "error" | "warning" | "success";
  maxNumLines?: number;
}

export function Title({
  children,
  as = "p",
  size = "medium",
  weight = "semibold",
  tone = "default",
  maxNumLines = 1,
  className,
  style,
  ref,
  ...rest
}: Readonly<TitleProps>) {
  const Component = as as React.ElementType;
  const clamped = maxNumLines > 0;

  return (
    <Component
      {...rest}
      ref={ref}
      className={clsx(styles.title({ size, weight, tone, clamped }), className)}
      style={{
        ...style,
        [vars.maxNumLines]: maxNumLines,
      }}
    >
      {children}
    </Component>
  );
}
