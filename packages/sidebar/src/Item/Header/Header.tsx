import { Anchor, type AnchorProps } from "@wondesign/headless/Anchor";
import { clsx } from "clsx";

import { useSidebarItem } from "@/contexts/item";
import { useSidebarInternal } from "@/contexts/sidebar";
import { styles } from "./styles.css";

export interface SidebarItemHeaderProps extends Omit<AnchorProps, "href"> {
  href: string;
  icon?: React.ReactNode;
  right?: React.ReactNode;
  isActive?: boolean;
}

export function SidebarItemHeader({
  href,
  icon,
  right,
  isActive = false,
  className,
  style,
  ...rest
}: Readonly<SidebarItemHeaderProps>) {
  const { state, collapse } = useSidebarInternal();
  const { label } = useSidebarItem();

  if (collapse === "icons" && !icon && process.env.NODE_ENV !== "production") {
    console.warn(
      `[WonDesign Sidebar] SidebarItem: 'icon' prop is required ` +
        `when sidebar collapse is 'icons'.`,
    );
  }

  const iconOnly = collapse === "icons" && state === "collapsed";

  return (
    <div
      className={clsx(styles.header, className)}
      style={style}
      data-active={isActive || undefined}
    >
      {icon}
      {!iconOnly && <span className={styles.label}>{label}</span>}
      {!iconOnly && right}
      <Anchor
        {...rest}
        href={href}
        aria-current={isActive ? "page" : undefined}
        aria-label={label}
        className={styles.overlayLink}
      />
    </div>
  );
}
