import { clsx } from "clsx";

import { Pressable, type PressableProps } from "@/Pressable/Pressable";
import { styles } from "./styles.css";

export interface LinkButtonProps extends Omit<PressableProps, "children"> {
  children: React.ReactNode;
  appearance?: "default" | "primary" | "muted" | "inherit";
  underline?: "hover" | "always" | "none";
}

export function LinkButton({
  children,
  appearance = "default",
  underline = "hover",
  className,
  ...rest
}: Readonly<LinkButtonProps>) {
  const finalUnderline = appearance === "inherit" ? "always" : underline;

  return (
    <Pressable
      {...rest}
      className={clsx(
        styles.link({ appearance, underline: finalUnderline }),
        className,
      )}
    >
      {children}
    </Pressable>
  );
}
