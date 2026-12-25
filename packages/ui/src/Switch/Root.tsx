import {
  SwitchRoot as Root,
  type SwitchRootProps as Props,
} from "@wondesign/headless/Switch";

import { Pressable } from "@/Pressable/Pressable";
import { styles, vars } from "./styles.css";

export interface SwitchRootProps extends Props {
  size?: "small" | "medium" | "large";
  color?: string;
}

export function SwitchRoot({
  children,
  asChild = false,
  size = "medium",
  color,
  className,
  style,
  ...rest
}: Readonly<SwitchRootProps>) {
  return (
    <Root {...rest} asChild className={className} style={style}>
      {asChild ? (
        children
      ) : (
        <Pressable
          className={styles.track({ size })}
          style={{ [vars.color]: color }}
        >
          {children}
        </Pressable>
      )}
    </Root>
  );
}
