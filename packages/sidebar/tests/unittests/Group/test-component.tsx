import { SidebarProvider } from "@/contexts/Provider";
import { SidebarBody } from "@/Body/Body";
import { SidebarNav } from "@/Nav/Nav";
import { SidebarToggle } from "@/Toggle/Toggle";
import { SidebarGroupRoot } from "@/Group/Root/Root";
import { SidebarGroupHeader } from "@/Group/Header/Header";
import { SidebarGroupSubitems } from "@/Group/Subitems/Subitems";
import { SidebarGroupToggle } from "@/Group/Toggle/Toggle";

export function TestComponent({
  children,
  collapse,
  subitemsOnCollapse = "hide",
}: Readonly<{
  children?: React.ReactNode;
  collapse?: "hide" | "icons" | "disable";
  subitemsOnCollapse?: "hide" | "flatten";
}>) {
  return (
    <SidebarProvider collapse={collapse}>
      <SidebarBody>
        <SidebarNav>
          {children || (
            <>
              <SidebarGroupRoot
                variant="flat"
                subitemsOnCollapse={subitemsOnCollapse}
              >
                <SidebarGroupHeader data-testid="flat-header">
                  Flat Group
                </SidebarGroupHeader>
                <SidebarGroupSubitems data-testid="flat-subitems">
                  <span>Flat Group Item 1</span>
                  <span>Flat Group Item 2</span>
                </SidebarGroupSubitems>
              </SidebarGroupRoot>
              <SidebarGroupRoot
                variant="collapsible"
                subitemsOnCollapse={subitemsOnCollapse}
              >
                <SidebarGroupHeader data-testid="collapsible-header">
                  Collapsible Group
                  <SidebarGroupToggle
                    overlay
                    data-testid="collapsible-toggle"
                  />
                </SidebarGroupHeader>
                <SidebarGroupSubitems data-testid="collapsible-subitems">
                  <span>Collapsible Group Item 1</span>
                  <span>Collapsible Group Item 2</span>
                </SidebarGroupSubitems>
              </SidebarGroupRoot>
            </>
          )}
        </SidebarNav>
      </SidebarBody>
      <SidebarToggle data-testid="sidebar-toggle" />
    </SidebarProvider>
  );
}
