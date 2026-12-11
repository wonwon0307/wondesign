import { AppIcon, type IconName } from "@wondesign/icons";
import { clsx } from "clsx";

import { Pressable, type PressableProps } from "@/Pressable/Pressable";
import { Spinner } from "@/Spinner/Spinner";
import { styles, vars } from "./styles.css";

export type IconButtonProps = Omit<PressableProps, "children"> & {
  fallback?: React.ReactNode;
  appearance?: "filled" | "outlined" | "ghost";
  size?: string | number;
  color?: string;
  rounded?: boolean;
  spacious?: boolean;
} & (
    | {
        children?: never;
        icon: IconName;
      }
    | {
        children: React.ReactNode;
        icon?: never;
      }
  );

export function IconButton({
  icon,
  children,
  fallback,
  appearance = "outlined",
  rounded = false,
  spacious = false,
  size = "1em",
  color,
  isLoading = false,
  className,
  style,
  ...rest
}: Readonly<IconButtonProps>) {
  const content = icon ? <AppIcon icon={icon} size={size} /> : children;

  return (
    <Pressable
      {...rest}
      isLoading={isLoading}
      className={clsx(
        styles.iconButton({ appearance, rounded, spacious }),
        className,
      )}
      style={{ ...style, [vars.color]: color }}
    >
      {isLoading ? (
        <>
          <span className={styles.hide}>{content}</span>
          <span className={styles.overlay}>
            {fallback ?? <Spinner size={size} />}
          </span>
        </>
      ) : (
        content
      )}
    </Pressable>
  );
}
