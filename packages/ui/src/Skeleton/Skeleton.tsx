import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

type SkeletonAnimation = "pulse" | "wave" | "none";

export type SkeletonProps = Omit<React.ComponentProps<"div">, "aria-hidden"> & {
  animation?: SkeletonAnimation;
  width?: string | number;
  height?: string | number;
} & (
    | {
        circle?: false;
        lines?: number;
        radius?: "none" | "small" | "medium" | "large";
      }
    | { circle: true; lines?: never; radius?: never }
  );

function toLength(value?: string | number) {
  return typeof value === "number" ? `${value}px` : value;
}

export function Skeleton({
  circle = false,
  animation = "pulse",
  lines = 1,
  width,
  height,
  radius = circle ? "none" : "medium",
  className,
  style,
  ...rest
}: Readonly<SkeletonProps>) {
  if (lines > 1) {
    return (
      <div
        {...rest}
        aria-hidden="true"
        className={clsx(styles.lines, className)}
        style={{ ...style, [vars.lineWidth]: toLength(width) }}
      >
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i} // NOSONAR: safe to use index
            className={styles.skeleton({ animation, circle: false, radius })}
            style={{
              [vars.width]: i === lines - 1 ? "60%" : "100%",
              [vars.height]: toLength(height),
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      {...rest}
      aria-hidden="true"
      className={clsx(
        styles.skeleton({ animation, circle, radius }),
        className,
      )}
      style={{
        ...style,
        [vars.width]: toLength(width),
        [vars.height]: toLength(height),
      }}
    />
  );
}
