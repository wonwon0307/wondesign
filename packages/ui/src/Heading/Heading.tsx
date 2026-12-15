import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

type TagOptions = Pick<
  React.JSX.IntrinsicElements,
  "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
>;

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level: HeadingLevel;
  children: React.ReactNode;
  size?: "small" | "medium" | "large";
  weight?: "semibold" | "bold";
  tone?: "default" | "primary" | "inverted";
  maxNumLines?: number;
  ref?: React.Ref<HTMLHeadingElement>;
}

const tagMap: Record<HeadingLevel, keyof TagOptions> = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
};

export function Heading({
  level,
  children,
  size = defaultSize(level),
  weight = defaultWeight(level),
  tone = "default",
  maxNumLines = 1,
  className,
  style,
  ref,
  ...rest
}: Readonly<HeadingProps>) {
  const Component = tagMap[level];
  const clamped = maxNumLines > 0;

  return (
    <Component
      {...rest}
      ref={ref}
      className={clsx(
        styles.heading({ size, weight, tone, clamped }),
        className,
      )}
      style={{
        ...style,
        [vars.maxNumLines]: maxNumLines,
      }}
    >
      {children}
    </Component>
  );
}

function defaultSize(level: HeadingLevel) {
  switch (level) {
    case 1:
      return "large";
    case 2:
      return "medium";
    default:
      return "small";
  }
}

function defaultWeight(level: HeadingLevel) {
  switch (level) {
    case 1:
    case 2:
    case 3:
      return "bold";
    default:
      return "semibold";
  }
}
