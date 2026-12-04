import {
  CollapsibleToggle,
  type CollapsibleToggleProps,
} from "@wondesign/headless/Collapsible";
import { clsx } from "clsx";

import { useSidebarGroup } from "@/contexts/group";
import { styles } from "./styles.css";

export interface SidebarGroupToggleProps extends CollapsibleToggleProps {
  overlay?: boolean;
}

export function SidebarGroupToggle({
  overlay = false,
  className,
  ...rest
}: Readonly<SidebarGroupToggleProps>) {
  useSidebarGroup();

  return (
    <CollapsibleToggle
      {...rest}
      className={clsx(styles.toggle({ overlay }), className)}
    />
  );
}
