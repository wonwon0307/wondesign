import {
  CollapsibleToggle,
  type CollapsibleToggleProps,
} from "@wondesign/headless/Collapsible";
import { AppIcon } from "@wondesign/icons";
import { clsx } from "clsx";

import { useSidebarItem } from "@/contexts/item";
import { useSidebarInternal } from "@/contexts/sidebar";
import { styles } from "./styles.css";

export type SidebarItemToggleProps = CollapsibleToggleProps;

export function SidebarItemToggle({
  children = <DefaultToggle />,
  className,
  ...rest
}: Readonly<SidebarItemToggleProps>) {
  const { state } = useSidebarInternal();
  const { label, variant, hasSubitems } = useSidebarItem();

  if (!hasSubitems || variant !== "collapsible") {
    return null;
  }

  return (
    <CollapsibleToggle
      aria-label={`Toggle ${label} item`}
      {...rest}
      isDisabled={state !== "expanded"}
      className={clsx(styles.toggle, className)}
    >
      {children}
    </CollapsibleToggle>
  );
}

function DefaultToggle() {
  return (
    <AppIcon size={20} icon="chevron-right" className={styles.defaultIcon} />
  );
}
