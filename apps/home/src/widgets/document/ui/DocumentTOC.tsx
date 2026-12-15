"use client";

import Link from "next/link";
import { Heading } from "@wondesign/ui/Heading";
import { NavbarRoot, NavbarList, NavbarLink } from "@wondesign/ui/Navbar";
import type { DocsTocEntry } from "@wondocs/core/pages";

import { useActiveHeading } from "../lib/useActiveHeading";
import { styles } from "./styles.css";

interface Props {
  items: DocsTocEntry[];
}

export function DocumentTOC({ items }: Readonly<Props>) {
  const activeId = useActiveHeading(items.map((item) => item.href));

  return (
    <NavbarRoot
      currentPath={`#${activeId}`}
      scope="section"
      vertical
      className={styles.toc}
      aria-label="Table of contents"
      reset
    >
      <Heading level={4} className={styles.heading}>
        On this page
      </Heading>
      <NavbarList className={styles.list}>
        {items.map((item) => (
          <NavbarLink
            as={Link}
            href={item.href}
            key={item.href}
            data-depth={item.depth}
            reset
            className={styles.link({ depth: item.depth })}
          >
            {item.value}
          </NavbarLink>
        ))}
      </NavbarList>
    </NavbarRoot>
  );
}
