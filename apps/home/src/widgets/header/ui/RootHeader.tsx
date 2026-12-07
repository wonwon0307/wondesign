"use client";

import { usePathname } from "next/navigation";
import { useLightDark } from "@wondesign/theme/light-dark";
import { Anchor } from "@wondesign/ui/Anchor";
import { AppIcon } from "@wondesign/ui/AppIcon";
import { IconButton } from "@wondesign/ui/IconButton";
import { IconLink } from "@wondesign/ui/IconLink";
import { Navbar, NavLink } from "@wondesign/ui/Navbar";
import { TextTooltip } from "@wondesign/ui/Tooltip";

import { WonDesignLogo, GithubLogo } from "@/shared/ui/Logos";
import { styles } from "./styles.css";

export function RootHeader() {
  const { colorScheme } = useLightDark();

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
        <Navbar aria-label="Main Tab Navigation" className={styles.tabs}>
          <NavLink
            href="/foundations"
            isActive={pathname?.startsWith("/foundations")}
          >
            Foundations
          </NavLink>
          <NavLink href="/ui" isActive={pathname?.startsWith("/ui")}>
            UI
          </NavLink>
        </Navbar>
        <div className={styles.links}>
          <IconButton appearance="ghost" aria-label="Theme Settings">
            <AppIcon
              icon={colorScheme === "light" ? "sun" : "moon"}
              size={24}
            />
          </IconButton>
          <TextTooltip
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
          </TextTooltip>
        </div>
      </div>
    </header>
  );
}
