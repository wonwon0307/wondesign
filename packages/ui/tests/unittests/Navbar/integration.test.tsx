import { render, renderHook } from "@testing-library/react";

import { useNavbar } from "@/Navbar/contexts";
import { Navbar } from "@/Navbar/Navbar";
import { NavLink } from "@/Navbar/NavLink";

describe("Navbar", () => {
  it("should render with default properties correctly", () => {
    const { getAllByRole, getByRole, getByTestId } = render(
      <Navbar aria-label="Test Navigation" data-testid="list">
        <NavLink href="#" data-testid="link">
          Home
        </NavLink>
        <NavLink href="#about">About</NavLink>
        <NavLink href="#contact">Contact</NavLink>
      </Navbar>,
    );

    // 1. Navbar (default orientation is horizontal)
    const nav = getByRole("navigation");
    expect(nav.tagName).toBe("NAV");
    expect(nav.getAttribute("aria-label")).toBe("Test Navigation");
    const list = getByRole("list");
    expect(list.tagName).toBe("UL");
    expect(list.dataset.orientation).toBe("horizontal");

    // 2. NavLink (check the first link)
    const items = getAllByRole("listitem");
    const link = getByTestId("link");
    expect(items).toHaveLength(3);
    expect(items[0].tagName).toBe("LI");
    expect(link.tagName).toBe("A");
    expect(link.getAttribute("href")).toBe("#");
    expect(link.dataset.active).toBeUndefined();
  });

  it("should render vertical navbars correctly", () => {
    const { getByRole } = render(
      <Navbar aria-label="Test Navigation" vertical>
        <NavLink href="#">Home</NavLink>
        <NavLink href="#about">About</NavLink>
        <NavLink href="#contact">Contact</NavLink>
      </Navbar>,
    );

    const list = getByRole("list");
    expect(list.dataset.orientation).toBe("vertical");
  });

  it("should render disabled and active NavLink correctly", () => {
    const { getByTestId } = render(
      <Navbar aria-label="Test Navigation" data-testid="nav">
        <NavLink href="#" isDisabled data-testid="disabled-link">
          Disabled
        </NavLink>
        <NavLink href="#" isActive data-testid="active-link">
          Active
        </NavLink>
      </Navbar>,
    );

    const disabledLink = getByTestId("disabled-link");
    expect(disabledLink.getAttribute("aria-disabled")).toBe("true");
    expect(disabledLink.dataset.disabled).toBe("true");

    const activeLink = getByTestId("active-link");
    expect(activeLink.getAttribute("aria-current")).toBe("page");
    expect(activeLink.dataset.active).toBe("true");
  });

  it("should prefer aria-labelledby over aria-label when both are provided", () => {
    const { getByRole } = render(
      <Navbar
        aria-label="Test Navigation"
        aria-labelledby="nav-label"
        data-testid="nav"
      >
        <NavLink href="#" data-testid="link">
          Home
        </NavLink>
      </Navbar>,
    );

    const nav = getByRole("navigation");
    expect(nav.getAttribute("aria-label")).toBeNull();
    expect(nav.getAttribute("aria-labelledby")).toBe("nav-label");
  });

  it("should warn in console if neither aria-label nor aria-labelledby is provided", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});

    render(
      <Navbar data-testid="nav">
        <NavLink href="#" data-testid="link">
          Home
        </NavLink>
      </Navbar>,
    );

    expect(console.warn).toHaveBeenCalledWith(
      "[WonDesign Navbar] It is strongly recommended to provide either an aria-label or aria-labelledby for the navigation element.",
    );
  });

  it("useNavbar() should throw if used outside of a Navbar context", () => {
    expect(() => renderHook(() => useNavbar())).toThrow(
      "[WonDesign Navbar] useNavbar() must be used within a Navbar component.",
    );
  });
});
