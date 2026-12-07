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
  containsActive?: boolean;
  subitemsOnCollapse?: "flatten"; // "menu"
}

export function SidebarItem({
  children,
  defaultOpen = false,
  containsActive = false,
  subitemsOnCollapse = "flatten",
  href,
  label,
  right,
  icon,
  as,
  isActive = false,
  isDisabled = false,
  openInNewTab,
  ...rest
}: Readonly<SidebarItemProps>) {
  const { state, collapse } = useSidebarInternal();

  const collapsed = state === "collapsed" && collapse === "icons";

  return (
    <SidebarItemRoot
      {...rest}
      label={label}
      variant="collapsible"
      hasSubitems={Boolean(children)}
      defaultOpen={defaultOpen}
      containsActive={containsActive}
      subitemsOnCollapse={subitemsOnCollapse}
    >
      <SidebarItemHeader
        href={href}
        icon={icon}
        right={right}
        as={as}
        isActive={isActive}
        isDisabled={isDisabled}
        openInNewTab={openInNewTab}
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
