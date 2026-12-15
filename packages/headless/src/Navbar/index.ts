import { NavbarRoot } from "./Root";
import { NavbarLink } from "./Link";
import { NavbarList } from "./List";

export const Navbar = Object.assign(NavbarRoot, {
  Link: NavbarLink,
  List: NavbarList,
});

export { useNavbar } from "./contexts";

export { NavbarRoot } from "./Root";
export { NavbarLink } from "./Link";
export { NavbarList } from "./List";

export type { NavbarMatch } from "./match";
export type { NavbarRootProps } from "./Root";
export type { NavbarLinkProps } from "./Link";
export type { NavbarListProps } from "./List";
