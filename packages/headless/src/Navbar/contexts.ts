import { createContext, useContext } from "react";

type NavbarContextValue = {
  orientation: "vertical" | "horizontal";
  scope: "page" | "section";
  isPathActive: (href: string) => boolean;
  scopeKey: string;
};

export const NavbarContext = createContext<NavbarContextValue | null>(null);
export const ListContext = createContext<string | null>(null);

export function useNavbarInternal() {
  const context = useContext(NavbarContext);

  if (!context) {
    throw new Error(
      "[WonDesign Headless] useNavbar() must be used inside a NavbarRoot.",
    );
  }

  return context;
}

export function useNavbar() {
  const { orientation, scope, isPathActive } = useNavbarInternal();

  return { orientation, scope, isPathActive };
}
