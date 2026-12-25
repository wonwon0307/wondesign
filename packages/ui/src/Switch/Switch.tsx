import { clsx } from "clsx";

import { Pressable } from "@/Pressable/Pressable";
import { SwitchRoot, type SwitchRootProps } from "./Root";
import { SwitchThumb } from "./Thumb";
import { styles, vars } from "./styles.css";

export type SwitchProps = Omit<SwitchRootProps, "children" | "asChild"> &
  (
    | {
        label: string;
        "aria-label"?: string;
      }
    | {
        label?: never;
        "aria-label": string;
      }
  );

export function Switch({
  label,
  size = "medium",
  color,
  className,
  ...rest
}: Readonly<SwitchProps>) {
  return (
    <SwitchRoot {...rest} asChild className={clsx(styles.button, className)}>
      <Pressable>
        <span
          className={styles.track({ size })}
          style={{ [vars.color]: color }}
        >
          <SwitchThumb />
        </span>
        {label}
      </Pressable>
    </SwitchRoot>
  );
}
