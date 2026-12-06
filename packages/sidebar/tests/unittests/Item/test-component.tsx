import { SidebarProvider } from "@/contexts/Provider";
import { SidebarBody } from "@/Body/Body";
import { SidebarNav } from "@/Nav/Nav";
import { SidebarToggle } from "@/Toggle/Toggle";
import { SidebarItemRoot } from "@/Item/Root/Root";
import { SidebarItemHeader } from "@/Item/Header/Header";
import { SidebarItemSubitems } from "@/Item/Subitems/Subitems";
import { SidebarItemToggle } from "@/Item/Toggle/Toggle";

export function TestComponent({
  children,
  collapse,
  subitemsOnCollapse = "flatten",
}: Readonly<{
  children?: React.ReactNode;
  collapse?: "hide" | "icons" | "disable";
  subitemsOnCollapse?: "flatten" | "hide";
}>) {
  const icon = collapse === "icons" ? <span>icon</span> : undefined;

  return (
    <SidebarProvider collapse={collapse}>
      <SidebarBody>
        <SidebarNav>
          {children || (
            <>
              <SidebarItemRoot label="No Subitems Item">
                <SidebarItemHeader href="/i1" icon={icon} />
              </SidebarItemRoot>
              <SidebarItemRoot
                label="Flat Subitems"
                hasSubitems
                variant="flat"
                subitemsOnCollapse={subitemsOnCollapse}
              >
                <SidebarItemHeader href="/i2" icon={icon} />
                <SidebarItemSubitems data-testid="flat-subitems">
                  <span>Flat Subitem 1</span>
                  <span>Flat Subitem 2</span>
                </SidebarItemSubitems>
              </SidebarItemRoot>
              <SidebarItemRoot
                label="Collapsible Subitems"
                hasSubitems
                variant="collapsible"
                subitemsOnCollapse={subitemsOnCollapse}
              >
                <SidebarItemHeader
                  href="/i2"
                  icon={<SidebarItemToggle data-testid="item-toggle" />}
                />
                <SidebarItemSubitems data-testid="collapsible-subitems">
                  <span>Collapsible Subitem 1</span>
                  <span>Collapsible Subitem 2</span>
                </SidebarItemSubitems>
              </SidebarItemRoot>
            </>
          )}
        </SidebarNav>
      </SidebarBody>
      <SidebarToggle data-testid="sidebar-toggle" />
    </SidebarProvider>
  );
}
