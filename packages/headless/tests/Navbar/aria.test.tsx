import { render } from "@testing-library/react";

import { TestComponent } from "./test-component";

describe("Navbar - aria attributes", () => {
  it("should have correct aria attributes in page scope", () => {
    const { getByTestId, getByText } = render(
      <TestComponent currentPath="/test" aria-label="Navbar" />,
    );

    const root = getByTestId("navbar-root");
    expect(root).toBeTruthy();
    expect(root.getAttribute("aria-label")).toBe("Navbar");
    expect(root.getAttribute("aria-labelledby")).toBeNull();

    const active = getByText("Link 1");
    expect(active).toBeTruthy();
    expect(active.getAttribute("aria-current")).toBe("page");

    const inactive = getByText("Link 2");
    expect(inactive).toBeTruthy();
    expect(inactive.getAttribute("aria-current")).toBeNull();
  });

  it("should have correct aria attributes in section scope", () => {
    const { getByTestId, getByText } = render(
      <TestComponent scope="section" currentPath="/test" aria-label="Navbar" />,
    );

    const root = getByTestId("navbar-root");
    expect(root).toBeTruthy();
    expect(root.getAttribute("aria-label")).toBe("Navbar");
    expect(root.getAttribute("aria-labelledby")).toBeNull();

    const active = getByText("Link 1");
    expect(active).toBeTruthy();
    expect(active.getAttribute("aria-current")).toBe("location");

    const inactive = getByText("Link 2");
    expect(inactive).toBeTruthy();
    expect(inactive.getAttribute("aria-current")).toBeNull();
  });

  it("should correctly wrap links in a list when wrapped by NavbarList", () => {
    const { getByTestId, getAllByRole } = render(
      <TestComponent isList aria-label="Navbar" />,
    );

    const list = getByTestId("navbar-list");
    expect(list).toBeTruthy();

    const listItems = getAllByRole("listitem");
    expect(listItems).toHaveLength(4);
  });

  it("should handle aria-labelledby attribute", () => {
    const { getByTestId } = render(
      <TestComponent aria-labelledby="navbar-label" />,
    );

    const root = getByTestId("navbar-root");
    expect(root).toBeTruthy();
    expect(root.getAttribute("aria-label")).toBeNull();
    expect(root.getAttribute("aria-labelledby")).toBe("navbar-label");
  });

  it("should not set aria-label if aria-labelledby is provided", () => {
    const { getByTestId } = render(
      <TestComponent aria-label="Navbar" aria-labelledby="navbar-label" />,
    );

    const root = getByTestId("navbar-root");
    expect(root).toBeTruthy();
    expect(root.getAttribute("aria-label")).toBeNull();
    expect(root.getAttribute("aria-labelledby")).toBe("navbar-label");
  });

  it("should warn in console when both aria-label and aria-labelledby are missing", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});

    render(<TestComponent />);

    expect(console.warn).toHaveBeenCalledWith(
      "[WonDesign Headless] Navbar: It is strongly recommended to provide either an aria-label or aria-labelledby.",
    );

    vi.restoreAllMocks();
  });
});
