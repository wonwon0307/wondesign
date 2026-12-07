import { createContext, useContext } from "react";

interface GroupContextValue {
  variant: "flat" | "collapsible";
  subitemsOnCollapse: "hide" | "flatten";
}

export const GroupContext = createContext<GroupContextValue | undefined>(
  undefined,
);

export function useSidebarGroup() {
  const context = useContext(GroupContext);

  if (!context) {
    throw new Error(
      "[WonDesign Sidebar] SidebarGroup components must be used inside SidebarGroupRoot.",
    );
  }

  return context;
}
