import { clsx } from "clsx";

import { styles } from "./styles.css";

type TagOptions = Pick<
  React.JSX.IntrinsicElements,
  "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
>;

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level: HeadingLevel;
  children: React.ReactNode;
  size?: "smaller" | "normal" | "larger";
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
  size = "normal",
  tone = "default",
  maxNumLines = 1,
  className,
  style,
  ref,
  ...rest
}: Readonly<HeadingProps>) {
  const Component = tagMap[level];
  const clamped = maxNumLines > 0;

  const finalLevel = () => {
    if (size === "smaller") return Math.min(level + 1, 6) as HeadingLevel;
    if (size === "larger") return Math.max(level - 1, 1) as HeadingLevel;
    return level;
  };

  return (
    <Component
      {...rest}
      ref={ref}
      className={clsx(
        styles.heading({ level: finalLevel(), tone, clamped }),
        className,
      )}
      style={clamped ? { ...style, WebkitLineClamp: maxNumLines } : style}
    >
      {children}
    </Component>
  );
}
