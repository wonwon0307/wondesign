"use client";

import { usePathname } from "next/navigation";
import { Anchor } from "@wondesign/ui/Anchor";
import { AppIcon } from "@wondesign/ui/AppIcon";
import { IconLink } from "@wondesign/ui/IconLink";
import { NavbarRoot, NavbarLink, NavbarList } from "@wondesign/ui/Navbar";
import { Tooltip } from "@wondesign/ui/Tooltip";

import { ThemeButton } from "@/features/theme-switch";
import { WonDesignLogo, GithubLogo } from "@/shared/ui/Logos";
import { styles } from "./styles.css";

export function RootHeader() {
  const pathname = usePathname();

  return (
    <header role="banner" className={styles.header}>
      <div className={styles.headerLeft}>
        <Anchor href="/" className={styles.homeLink}>
          <WonDesignLogo size={32} />
          <span className={styles.homeText}>WonDesign</span>
        </Anchor>
      </div>
      <div className={styles.headerRight}>
        <NavbarRoot
          match="prefix"
          currentPath={pathname}
          aria-label="Main Tab Navigation"
          reset
        >
          <NavbarList className={styles.tabs}>
            <NavbarLink href="/foundations">Foundations</NavbarLink>
            <NavbarLink href="/ui">UI</NavbarLink>
          </NavbarList>
        </NavbarRoot>
        <div className={styles.links}>
          <ThemeButton />
          <Tooltip
            text="View the source code on GitHub"
            left={<AppIcon icon="external-link" />}
            asChild
          >
            <IconLink
              href="https://github.com/wonwon0307/wondesign"
              appearance="ghost"
              aria-label="GitHub"
            >
              <GithubLogo />
            </IconLink>
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
