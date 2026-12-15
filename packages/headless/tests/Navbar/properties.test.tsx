import { render } from "@testing-library/react";

import { NavbarRoot } from "@/Navbar/Root";
import { NavbarList } from "@/Navbar/List";
import { NavbarLink } from "@/Navbar/Link";
import { TestComponent } from "./test-component";

describe("Navbar - properties", () => {
  it("respects the vertical prop", () => {
    const { getByTestId, getByText } = render(
      <TestComponent vertical isList aria-label="navbar" />,
    );

    const root = getByTestId("navbar-root");
    expect(root).toBeTruthy();
    expect(root.getAttribute("data-orientation")).toBe("vertical");

    const list = getByTestId("navbar-list");
    expect(list).toBeTruthy();
    expect(list.getAttribute("data-orientation")).toBe("vertical");

    const link = getByText("Link 1");
    expect(link).toBeTruthy();
    expect(link.getAttribute("data-orientation")).toBe("vertical");
  });

  it("correctly computes match in exact mode", () => {
    // default mode is exact
    // /1 와 /1/은 같은 것으로 취급
    const { getByText } = render(
      <TestComponent currentPath="/test/" aria-label="navbar" />,
    );

    const active = getByText("Link 1");
    expect(active).toBeTruthy();
    expect(active.getAttribute("aria-current")).toBe("page");

    const inactive = getByText("Link 2");
    expect(inactive).toBeTruthy();
    expect(inactive.getAttribute("aria-current")).toBeNull();

    const home = getByText("Home");
    expect(home).toBeTruthy();
    expect(home.getAttribute("aria-current")).toBeNull();
  });

  it("correctly computes match in prefix mode", () => {
    // query string은 무시
    const { getByText } = render(
      <TestComponent
        currentPath="/test-link/sub-path?a=1"
        match="prefix"
        aria-label="navbar"
      />,
    );

    const active = getByText("Link 2");
    expect(active).toBeTruthy();
    expect(active.getAttribute("aria-current")).toBe("page");

    const inactive = getByText("Link 1");
    expect(inactive).toBeTruthy();
    expect(inactive.getAttribute("aria-current")).toBeNull();

    const home = getByText("Home");
    expect(home).toBeTruthy();
    expect(home.getAttribute("aria-current")).toBeNull();
  });

  it("correctly computes match in custom mode", () => {
    const { getByText } = render(
      <TestComponent
        currentPath="/test/sub/path"
        match={(path, href) => path.startsWith(href)}
        aria-label="navbar"
      />,
    );

    const active = getByText("Link 1");
    expect(active).toBeTruthy();
    expect(active.getAttribute("aria-current")).toBe("page");

    const inactive = getByText("Link 2");
    expect(inactive).toBeTruthy();
    expect(inactive.getAttribute("aria-current")).toBeNull();

    const home = getByText("Home");
    expect(home).toBeTruthy();
    expect(home.getAttribute("aria-current")).toBe("page");
  });

  it("isActive in NavbarLink correctly overrides match computation", () => {
    const { getByText } = render(
      <NavbarRoot currentPath="/test-active" aria-label="navbar">
        <NavbarLink href="/test" isActive>
          Test 1
        </NavbarLink>
        <NavbarLink href="/test-active" isActive={false}>
          Test 2
        </NavbarLink>
      </NavbarRoot>,
    );

    const active = getByText("Test 1");
    expect(active).toBeTruthy();
    expect(active.getAttribute("aria-current")).toBe("page");

    const inactive = getByText("Test 2");
    expect(inactive).toBeTruthy();
    expect(inactive.getAttribute("aria-current")).toBeNull();
  });

  it("supports the asChild prop", () => {
    const { getByText } = render(
      <NavbarRoot asChild aria-label="navbar">
        <NavbarList asChild>
          <ol>
            <NavbarLink as="a" href="/item-1">
              Item 1
            </NavbarLink>
          </ol>
        </NavbarList>
      </NavbarRoot>,
    );

    const item = getByText("Item 1");
    expect(item).toBeTruthy();
  });
});
