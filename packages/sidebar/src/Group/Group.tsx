import { AppIcon } from "@wondesign/icons";

import { SidebarGroupHeader } from "./Header/Header";
import { SidebarGroupRoot } from "./Root/Root";
import { SidebarGroupSubitems } from "./Subitems/Subitems";
import { SidebarGroupToggle } from "./Toggle/Toggle";
import { styles } from "./styles.css";

export interface SidebarGroupProps {
  children: React.ReactNode;
  label: string;
  right?: React.ReactNode;
  subitemsOnCollapse?: "hide" | "flatten";
  defaultOpen?: boolean;
}

export function SidebarGroup({
  children,
  label,
  right,
  defaultOpen = false,
  subitemsOnCollapse = "flatten",
  ...rest
}: Readonly<SidebarGroupProps>) {
  return (
    <SidebarGroupRoot
      {...rest}
      variant="collapsible"
      defaultOpen={defaultOpen}
      subitemsOnCollapse={subitemsOnCollapse}
    >
      <SidebarGroupHeader className={styles.header}>
        <div className={styles.labelSlot}>
          {label}
          <AppIcon icon="chevron-right" className={styles.icon} />
        </div>
        <div className={styles.right}>{right}</div>
        <SidebarGroupToggle
          overlay
          aria-label={`Toggle ${label} group`}
          className={styles.overlayToggle}
        />
      </SidebarGroupHeader>
      <SidebarGroupSubitems className={styles.subitems}>
        {children}
      </SidebarGroupSubitems>
    </SidebarGroupRoot>
  );
}
