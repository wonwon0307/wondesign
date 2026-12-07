import { fireEvent, render } from "@testing-library/react";

import { SidebarGroupRoot } from "@/Group/Root/Root";
import { SidebarGroupHeader } from "@/Group/Header/Header";
import { SidebarGroupSubitems } from "@/Group/Subitems/Subitems";
import { SidebarGroupToggle } from "@/Group/Toggle/Toggle";
import { TestComponent } from "@tests/test-component";

describe("SidebarGroup - collapsible group", () => {
  it("should toggle the group correctly", () => {
    const { getByTestId } = render(
      <TestComponent>
        <SidebarGroupRoot>
          <SidebarGroupHeader>
            <SidebarGroupToggle data-testid="group-toggle" />
            Group Header
          </SidebarGroupHeader>
          <SidebarGroupSubitems>
            <div>Subitem</div>
          </SidebarGroupSubitems>
        </SidebarGroupRoot>
      </TestComponent>,
    );

    const sidebarToggle = getByTestId("sidebar-toggle");
    fireEvent.click(sidebarToggle);
    expect(sidebarToggle.dataset.state).toBe("expanded");

    const groupToggle = getByTestId("group-toggle");
    expect(groupToggle.dataset.state).toBe("closed");
    fireEvent.click(groupToggle);
    expect(groupToggle.dataset.state).toBe("open");
  });

  it("should render children only in icon mode (flatten)", () => {
    const { getByTestId } = render(
      <TestComponent collapse="icons">
        <SidebarGroupRoot>
          <SidebarGroupHeader data-testid="header">
            Parent Group
          </SidebarGroupHeader>
          <SidebarGroupSubitems data-testid="subitems">
            <div>Child Item</div>
          </SidebarGroupSubitems>
        </SidebarGroupRoot>
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    expect(toggle.dataset.state).toBe("collapsed");
    expect(getByTestId("header").getAttribute("aria-hidden")).toBe("true");
    expect(getByTestId("subitems").getAttribute("aria-hidden")).toBe("false");
  });

  it("should hide header and subitems in icon mode (hide)", () => {
    const { getByTestId } = render(
      <TestComponent collapse="icons">
        <SidebarGroupRoot subitemsOnCollapse="hide">
          <SidebarGroupHeader data-testid="header">
            Parent Group
          </SidebarGroupHeader>
          <SidebarGroupSubitems data-testid="subitems">
            <div>Child Item</div>
          </SidebarGroupSubitems>
        </SidebarGroupRoot>
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    expect(toggle.dataset.state).toBe("collapsed");
    expect(getByTestId("header").getAttribute("aria-hidden")).toBe("true");
    expect(getByTestId("subitems").getAttribute("aria-hidden")).toBe("true");
  });
});
