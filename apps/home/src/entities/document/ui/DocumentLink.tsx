"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SidebarItem, SidebarItemToggle } from "@wondesign/ui/Sidebar";
import { type DocsLink } from "@wondocs/core/sidebar";

import { styles } from "./styles.css";

interface Props {
  link: DocsLink;
  children?: React.ReactNode;
}

export function DocumentLink({ link, children }: Readonly<Props>) {
  const pathname = usePathname();
  const isExactMatch = pathname === link.url;
  const startsWithUrl = isExactMatch || pathname?.startsWith(link.url + "/");

  // isActive: children이 있으면 정확히 일치해야 active, 없으면 startsWith만 해도 active
  const isActive = link.items ? isExactMatch : startsWithUrl;

  return (
    <SidebarItem
      as={Link}
      containsActive={startsWithUrl}
      isActive={isActive}
      isDisabled={link.disabled}
      label={link.label}
      href={link.url}
      icon={
        children ? (
          <SidebarItemToggle
            className={styles.toggle}
            aria-label={`Toggle ${link.label} subitems`}
          />
        ) : (
          <div />
        )
      }
    >
      {children}
    </SidebarItem>
  );
}
