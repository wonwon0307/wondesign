import { render } from "@testing-library/react";

import { NavbarRoot } from "@/Navbar/Root";
import { NavbarList } from "@/Navbar/List";
import { NavbarLink } from "@/Navbar/Link";

describe("Navbar", () => {
  it("should render with default properties correctly (no list)", () => {
    const { getAllByRole, getByRole, getByTestId } = render(
      <NavbarRoot reset aria-label="Test Navigation" data-testid="list">
        <NavbarLink href="#" data-testid="link">
          Home
        </NavbarLink>
        <NavbarLink href="#about">About</NavbarLink>
        <NavbarLink href="#contact">Contact</NavbarLink>
      </NavbarRoot>,
    );

    // 1. Navbar (default orientation is horizontal)
    const nav = getByRole("navigation");
    expect(nav.tagName).toBe("NAV");
    expect(nav.getAttribute("aria-label")).toBe("Test Navigation");
    expect(nav.dataset.orientation).toBe("horizontal");

    // 2. NavLink (check the first link)
    const items = getAllByRole("link");
    expect(items).toHaveLength(3);
    const link = getByTestId("link");
    expect(link.tagName).toBe("A");
    expect(link.getAttribute("href")).toBe("#");
    expect(link.dataset.active).toBeUndefined();
  });

  it("should render vertical navbars correctly (in list)", () => {
    const { getByRole } = render(
      <NavbarRoot aria-label="Test Navigation" vertical>
        <NavbarList>
          <NavbarLink href="#">Home</NavbarLink>
          <NavbarLink href="#about">About</NavbarLink>
          <NavbarLink href="#contact">Contact</NavbarLink>
        </NavbarList>
      </NavbarRoot>,
    );

    const list = getByRole("list");
    expect(list.dataset.orientation).toBe("vertical");
  });

  it("should respect the reset prop", () => {
    const { getByTestId } = render(
      <NavbarRoot reset aria-label="Test Navigation" data-testid="navbar">
        <NavbarList reset data-testid="list">
          <NavbarLink href="#" reset data-testid="link">
            Home
          </NavbarLink>
        </NavbarList>
      </NavbarRoot>,
    );

    expect(getByTestId("navbar").className).toContain("reset_true");
    expect(getByTestId("list").className).toContain("reset_true");
    expect(getByTestId("link").className).toContain("reset_true");
  });
});
