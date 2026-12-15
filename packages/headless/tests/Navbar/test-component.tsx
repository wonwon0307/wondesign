import { NavbarRoot, type NavbarRootProps } from "@/Navbar/Root";
import { NavbarList } from "@/Navbar/List";
import { NavbarLink } from "@/Navbar/Link";

export function TestComponent({
  isList = false,
  ...rest
}: Omit<NavbarRootProps, "children"> & { isList?: boolean }) {
  return (
    <NavbarRoot {...rest} data-testid="navbar-root">
      {isList ? (
        <NavbarList data-testid="navbar-list">
          <NavbarLink href="/test">Link 1</NavbarLink>
          <NavbarLink href="/test-link">Link 2</NavbarLink>
          <NavbarLink href="/">Home</NavbarLink>
          <NavbarLink>Link with no href</NavbarLink>
        </NavbarList>
      ) : (
        <>
          <NavbarLink href="/test">Link 1</NavbarLink>
          <NavbarLink href="/test-link">Link 2</NavbarLink>
          <NavbarLink href="/">Home</NavbarLink>
          <NavbarLink>Link with no href</NavbarLink>
        </>
      )}
    </NavbarRoot>
  );
}
