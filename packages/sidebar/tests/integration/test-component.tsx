import { type BindableShortkey } from "@wondesign/interactions/shortkey";

import { SidebarProvider } from "@/contexts/Provider";
import { SidebarBody } from "@/Body/Body";
import { SidebarHeader } from "@/Header/Header";
import { SidebarNav } from "@/Nav/Nav";
import { SidebarFooter } from "@/Footer/Footer";
import { SidebarGroup } from "@/Group/Group";
import { SidebarItem } from "@/Item/Item";
import { SidebarToggle } from "@/Toggle/Toggle";

export function TestComponent({
  defaultOpen = false,
  collapse,
  keepMounted = false,
  shortkey = null,
  side = "left",
}: Readonly<{
  defaultOpen?: boolean;
  collapse?: "hide" | "icons" | "disable";
  keepMounted?: boolean;
  shortkey?: BindableShortkey | null;
  side?: "left" | "right";
}>) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      collapse={collapse}
      shortkey={shortkey}
      side={side}
    >
      <SidebarBody keepMounted={keepMounted} data-testid="body">
        <SidebarHeader>Header</SidebarHeader>
        <SidebarNav>
          <SidebarGroup
            label="Collapsible Group (hide)"
            subitemsOnCollapse="hide"
            data-testid="test-group"
          >
            <SidebarItem
              href="/group1/i1"
              label="Group 1 Item 1"
              icon="test-icon"
              isActive
            />
            <SidebarItem
              href="/group1/i2"
              label="Group 1 Item 2"
              icon="test-icon"
            />
          </SidebarGroup>
          <SidebarGroup
            label="Collapsible Group (flatten)"
            data-testid="another-test-group"
          >
            <SidebarItem
              href="/group2/i1"
              label="Group 2 Item 1"
              icon="test-icon"
            />
            <SidebarItem
              href="/group2/i2"
              label="Group 2 Item 2"
              icon="test-icon"
            />
          </SidebarGroup>
          <SidebarItem
            href="/igroup1"
            label="Item Group (collapsible)"
            icon="test-icon"
          >
            <SidebarItem
              href="/igroup1/i1"
              label="IGroup 1 Item 1"
              icon="test-icon"
            />
            <SidebarItem
              href="/igroup1/i2"
              label="IGroup 1 Item 2"
              icon="test-icon"
            />
          </SidebarItem>
        </SidebarNav>
        <SidebarFooter>Footer</SidebarFooter>
      </SidebarBody>
      <SidebarToggle data-testid="toggle" />
    </SidebarProvider>
  );
}
