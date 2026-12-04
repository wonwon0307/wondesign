import {
  CollapsibleToggle,
  type CollapsibleToggleProps,
} from "@wondesign/headless/Collapsible";
import { clsx } from "clsx";

import { styles } from "./styles.css";

export interface SidebarGroupToggleProps extends CollapsibleToggleProps {
  overlay?: boolean;
}

export function SidebarGroupToggle({
  overlay = false,
  className,
  ...rest
}: Readonly<SidebarGroupToggleProps>) {
  return (
    <CollapsibleToggle
      {...rest}
      className={clsx(styles.toggle({ overlay }), className)}
    />
  );
}
