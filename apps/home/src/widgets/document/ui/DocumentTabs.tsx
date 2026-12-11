"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navbar, NavLink } from "@wondesign/ui/Navbar";

import { type TabEntry } from "@/entities/document";
import { capitalize } from "@/shared/lib/capitalize";

interface Props {
  tabs: TabEntry[];
}

export function DocumentTabs({ tabs }: Readonly<Props>) {
  const pathname = usePathname();

  const sortedTabs = [...tabs].sort(compareTabs);

  const toLabel = (tabName: string) => {
    if (tabName === "api") return "API";
    if (tabName === "css-variables") return "CSS Variables";

    return capitalize(tabName.replaceAll("-", " "));
  };

  return (
    <Navbar aria-label="Document Tabs">
      {sortedTabs.map((tab) => (
        <NavLink
          key={tab.url}
          as={Link}
          href={tab.url}
          isActive={pathname === tab.url}
        >
          {toLabel(tab.slug)}
        </NavLink>
      ))}
    </Navbar>
  );
}

function compareTabs(a: TabEntry, b: TabEntry) {
  const order = ["overview", "setup", "usage", "examples", "tokens", "api"];
  const indexA = order.indexOf(a.slug);
  const indexB = order.indexOf(b.slug);

  if (indexA !== -1 && indexB !== -1) {
    return indexA - indexB;
  }
  if (indexA !== -1) return -1;
  if (indexB !== -1) return 1;
  return a.slug.localeCompare(b.slug);
}
