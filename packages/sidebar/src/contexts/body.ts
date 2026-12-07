import { createContext, useContext } from "react";

export const SidebarBodyContext = createContext<boolean>(false);

export function useSidebarBody() {
  const context = useContext(SidebarBodyContext);

  if (!context) {
    throw new Error(
      `[WonDesign Sidebar] SidebarNav, SidebarHeader and SidebarFooter must be used inside SidebarBody.`,
    );
  }

  return context;
}

export const SidebarNavContext = createContext<boolean>(false);

export function useSidebarNav() {
  const context = useContext(SidebarNavContext);

  if (!context) {
    throw new Error(
      `[WonDesign Sidebar] SidebarItem and SidebarGroup must be used inside SidebarNav.`,
    );
  }

  return context;
}

export const SidebarNavItemContext = createContext<boolean>(false);
