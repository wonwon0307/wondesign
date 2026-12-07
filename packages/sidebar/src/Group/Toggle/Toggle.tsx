import {
  CollapsibleToggle,
  type CollapsibleToggleProps,
} from "@wondesign/headless/Collapsible";
import { clsx } from "clsx";

import { useSidebarGroup } from "@/contexts/group";
import { useSidebarInternal } from "@/contexts/sidebar";
import { styles } from "./styles.css";

export interface SidebarGroupToggleProps extends CollapsibleToggleProps {
  overlay?: boolean;
}

export function SidebarGroupToggle({
  overlay = false,
  className,
  ...rest
}: Readonly<SidebarGroupToggleProps>) {
  const { state } = useSidebarInternal();
  const { variant } = useSidebarGroup();

  if (variant !== "collapsible") {
    return null;
  }

  return (
    <CollapsibleToggle
      {...rest}
      isDisabled={state !== "expanded"}
      className={clsx(styles.toggle({ overlay }), className)}
    />
  );
}
