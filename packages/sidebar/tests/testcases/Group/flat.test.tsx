import { fireEvent, render } from "@testing-library/react";

import { SidebarGroupRoot } from "@/Group/Root/Root";
import { SidebarGroupHeader } from "@/Group/Header/Header";
import { SidebarGroupSubitems } from "@/Group/Subitems/Subitems";
import { TestComponent } from "@tests/test-component";

describe("SidebarGroup - flat group", () => {
  it("should render the group correctly", () => {
    const { getByTestId, getByText } = render(
      <TestComponent>
        <SidebarGroupRoot variant="flat">
          <SidebarGroupHeader>Group Header</SidebarGroupHeader>
          <SidebarGroupSubitems>
            <div>Subitem</div>
          </SidebarGroupSubitems>
        </SidebarGroupRoot>
      </TestComponent>,
    );

    const sidebarToggle = getByTestId("sidebar-toggle");
    fireEvent.click(sidebarToggle);
    expect(sidebarToggle.dataset.state).toBe("expanded");

    expect(getByText("Group Header")).toBeTruthy();
    expect(getByText("Subitem")).toBeTruthy();
  });

  it("should render children only in icon mode (flatten)", () => {
    const { getByTestId } = render(
      <TestComponent collapse="icons">
        <SidebarGroupRoot variant="flat">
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
        <SidebarGroupRoot variant="flat" subitemsOnCollapse="hide">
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
