import { useSidebarInternal } from "@/contexts/sidebar";
import { SidebarItemHeader } from "./Header/Header";
import { SidebarItemRoot } from "./Root/Root";
import { SidebarItemSubitems } from "./Subitems/Subitems";
import { styles } from "./styles.css";

export interface SidebarItemProps {
  href: string;
  label: string;
  icon?: React.ReactNode;
  right?: React.ReactNode;
  as?: React.ElementType;
  isActive?: boolean;
  isDisabled?: boolean;
  openInNewTab?: boolean;
  children?: React.ReactNode;
  defaultOpen?: boolean;
  subitemsOnCollapse?: "flatten"; // "menu"
}

export function SidebarItem({
  children,
  defaultOpen = false,
  subitemsOnCollapse = "flatten",
  label,
  right,
  isActive = false,
  isDisabled = false,
  ...rest
}: Readonly<SidebarItemProps>) {
  const { state, collapse } = useSidebarInternal();

  const collapsed = state === "collapsed" && collapse === "icons";

  return (
    <SidebarItemRoot
      label={label}
      variant="collapsible"
      hasSubitems={Boolean(children)}
      defaultOpen={defaultOpen}
      subitemsOnCollapse={subitemsOnCollapse}
    >
      <SidebarItemHeader
        {...rest}
        right={right}
        isActive={isActive}
        isDisabled={isDisabled}
        className={styles.header({ isActive, isDisabled, collapsed })}
      />
      {Boolean(children) && (
        <SidebarItemSubitems className={styles.subitems}>
          {children}
        </SidebarItemSubitems>
      )}
    </SidebarItemRoot>
  );
}
