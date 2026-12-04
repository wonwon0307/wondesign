import { renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";

import { useSidebarBody, useSidebarNav } from "@/contexts/body";
import { useSidebarGroup } from "@/contexts/group";
import { useSidebarItem } from "@/contexts/item";
import { useSidebar, useSidebarInternal } from "@/contexts/sidebar";
import { useIsMobile } from "@/contexts/useIsMobile";

describe("Sidebar contexts - corner cases", () => {
  it("useSidebar and useInternalSidebar throw when used outside of a SidebarProvider", () => {
    expect(() => renderHook(() => useSidebar())).toThrow(
      "[WonDesign Sidebar] useSidebar() must be used inside SidebarProvider.",
    );

    expect(() => renderHook(() => useSidebarInternal())).toThrow(
      "[WonDesign Sidebar] useSidebar() must be used inside SidebarProvider.",
    );
  });

  it("useSidebarBody throws an error when used outside of SidebarBody", () => {
    expect(() => renderHook(() => useSidebarBody())).toThrow(
      "[WonDesign Sidebar] SidebarNav, SidebarHeader and SidebarFooter must be used inside SidebarBody.",
    );
  });

  it("useSidebarNav throws an error when used outside of SidebarNav", () => {
    expect(() => renderHook(() => useSidebarNav())).toThrow(
      "[WonDesign Sidebar] SidebarItem and SidebarGroup must be used inside SidebarNav.",
    );
  });

  it("useSidebarGroup throws an error when used outside of SidebarGroup", () => {
    expect(() => renderHook(() => useSidebarGroup())).toThrow(
      "[WonDesign Sidebar] SidebarGroup components must be used inside SidebarGroupRoot.",
    );
  });

  it("useSidebarItem throws an error when used outside of SidebarItem", () => {
    expect(() => renderHook(() => useSidebarItem())).toThrow(
      "[WonDesign Sidebar] SidebarItem components must be used inside SidebarItemRoot.",
    );
  });

  it("useIsMobile returns false in SSR environment", () => {
    const TestComponent = () => {
      const isMobile = useIsMobile();

      return <div>{isMobile ? "Mobile" : "Not Mobile"}</div>;
    };
    const html = renderToString(<TestComponent />);

    expect(html).toContain("Not Mobile");
  });
});
