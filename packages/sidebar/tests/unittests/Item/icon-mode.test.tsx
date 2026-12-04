import { fireEvent, render } from "@testing-library/react";

import { SidebarItemRoot } from "@/Item/Root/Root";
import { SidebarItemHeader } from "@/Item/Header/Header";
import { TestComponent } from "./test-component";

describe("SidebarItem - icon mode usage", () => {
  it("shows subitems in icon mode correctly", () => {
    const { getByTestId } = render(<TestComponent collapse="icons" />);

    const toggle = getByTestId("sidebar-toggle");
    const flatSubitems = getByTestId("flat-subitems");
    const collapsibleSubitems = getByTestId("collapsible-subitems");

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    expect(flatSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.dataset.state).toBe("closed");

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("collapsed");
    expect(collapsibleSubitems.dataset.state).toBe("open");
    expect(flatSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.getAttribute("aria-hidden")).toBe("false");
    // collapsible toggle should not work
    fireEvent.click(getByTestId("item-toggle"));
    expect(collapsibleSubitems.dataset.state).toBe("open");

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    expect(collapsibleSubitems.dataset.state).toBe("closed");
  });

  it("hides subitems in icon mode + hide", () => {
    const { getByTestId } = render(
      <TestComponent collapse="icons" subitemsOnCollapse="hide" />,
    );

    const toggle = getByTestId("sidebar-toggle");
    const flatSubitems = getByTestId("flat-subitems");
    const collapsibleSubitems = getByTestId("collapsible-subitems");

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    expect(flatSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.dataset.state).toBe("closed");

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("collapsed");
    expect(flatSubitems.getAttribute("aria-hidden")).toBe("true");
    expect(collapsibleSubitems.getAttribute("aria-hidden")).toBe("true");
    expect(collapsibleSubitems.dataset.state).toBe("closed");
  });

  it("should warn on console if icon is not provided in collapse-to-icons mode", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});

    render(
      <TestComponent collapse="icons">
        <SidebarItemRoot label="Link">
          <SidebarItemHeader href="#" data-testid="flat-header" />
        </SidebarItemRoot>
      </TestComponent>,
    );

    expect(console.warn).toHaveBeenCalledWith(
      expect.stringContaining(
        "SidebarItem: 'icon' prop is required when sidebar collapse is 'icons'.",
      ),
    );

    vi.restoreAllMocks();
  });
});
