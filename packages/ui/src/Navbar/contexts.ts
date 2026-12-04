import { createContext, useContext } from "react";

type NavbarContextType = {
  orientation: "vertical" | "horizontal";
};

export const NavbarContext = createContext<NavbarContextType | null>(null);

export function useNavbar() {
  const context = useContext(NavbarContext);

  if (!context) {
    throw new Error(
      `[WonDesign Navbar] useNavbar() must be used within a Navbar component.`,
    );
  }

  return context;
}
