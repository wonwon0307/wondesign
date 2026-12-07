import { fireEvent, render } from "@testing-library/react";

import { SidebarGroupRoot } from "@/Group/Root/Root";
import { SidebarGroupHeader } from "@/Group/Header/Header";
import { SidebarGroupSubitems } from "@/Group/Subitems/Subitems";
import { SidebarGroupToggle } from "@/Group/Toggle/Toggle";
import { TestComponent } from "@tests/test-component";

describe("SidebarGroup - corner cases", () => {
  vi.spyOn(console, "warn").mockImplementation(() => {});

  it("gracefully handles toggle inside non-collapsible group", () => {
    const { getByTestId, queryByTestId } = render(
      <TestComponent>
        <SidebarGroupRoot variant="flat">
          <SidebarGroupHeader>
            Group Header
            <SidebarGroupToggle data-testid="group-toggle" />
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

    expect(queryByTestId("group-toggle")).toBeNull();
    expect(console.warn).not.toHaveBeenCalled();
  });
});
