import { fireEvent, render } from "@testing-library/react";

import { SidebarItemRoot } from "@/Item/Root/Root";
import { SidebarItemHeader } from "@/Item/Header/Header";
import { SidebarItemSubitems } from "@/Item/Subitems/Subitems";
import { SidebarItemToggle } from "@/Item/Toggle/Toggle";
import { TestComponent } from "@tests/test-component";

describe("SidebarItem - corner cases", () => {
  vi.spyOn(console, "warn").mockImplementation(() => {});

  it("gracefully handles no subitems with `hasSubitems`", () => {
    const { getByTestId, getByText } = render(
      <TestComponent>
        <SidebarItemRoot label="No subitems with `hasSubitems`" hasSubitems>
          <SidebarItemHeader href="/misconfigured1" />
        </SidebarItemRoot>
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    expect(getByText("No subitems with `hasSubitems`")).toBeTruthy();
    expect(console.warn).not.toHaveBeenCalled();
  });

  it("gracefully handles subitems without `hasSubitems`", () => {
    const { getByTestId, getByText } = render(
      <TestComponent>
        <SidebarItemRoot label="Subitems without `hasSubitems`">
          <SidebarItemHeader href="/test" />
          <SidebarItemSubitems>
            <li>Child</li>
          </SidebarItemSubitems>
        </SidebarItemRoot>
      </TestComponent>,
    );

    fireEvent.click(getByTestId("sidebar-toggle"));
    expect(getByText("Subitems without `hasSubitems`")).toBeTruthy();
    expect(console.warn).not.toHaveBeenCalled();
  });

  it("gracefully handles toggle inside non-collapsible item", () => {
    const { getByTestId, queryByTestId } = render(
      <TestComponent>
        <SidebarItemRoot label="Toggle Inside No Subitems">
          <SidebarItemHeader
            href="/test1"
            right={<SidebarItemToggle data-testid="item-toggle-1" />}
          />
        </SidebarItemRoot>
        <SidebarItemRoot label="Toggle Inside Flat" hasSubitems variant="flat">
          <SidebarItemHeader
            href="/test2"
            right={<SidebarItemToggle data-testid="item-toggle-2" />}
          />
          <SidebarItemSubitems>
            <li>Child</li>
          </SidebarItemSubitems>
        </SidebarItemRoot>
      </TestComponent>,
    );

    fireEvent.click(getByTestId("sidebar-toggle"));

    // silently does not render toggle
    expect(queryByTestId("item-toggle-1")).toBeNull();
    expect(queryByTestId("item-toggle-2")).toBeNull();
    expect(console.warn).not.toHaveBeenCalled();
  });

  it("warns on console if icon is not given in icon-mode", () => {
    render(
      <TestComponent collapse="icons">
        <SidebarItemRoot label="Icon mode without icon">
          <SidebarItemHeader href="/test-icon" />
        </SidebarItemRoot>
      </TestComponent>,
    );

    expect(console.warn).toHaveBeenCalledWith(
      `[WonDesign Sidebar] SidebarItem: 'icon' prop is required ` +
        `when sidebar collapse is 'icons'.`,
    );
  });
});
