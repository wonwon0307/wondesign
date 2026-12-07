import { fireEvent, render } from "@testing-library/react";

import { SidebarItem } from "@/Item/Item";
import { TestComponent } from "@tests/test-component";

describe("SidebarItem - ready made item", () => {
  it("renders ready made items correctly", () => {
    const { getByTestId, getByText } = render(
      <TestComponent>
        <SidebarItem label="Basic Item" href="/basic" />
        <SidebarItem label="Item With Children" href="/with-children">
          <SidebarItem label="Subitem 1" href="/with-children/1" />
          <SidebarItem label="Subitem 2" href="/with-children/2" />
        </SidebarItem>
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");

    expect(getByText("Basic Item")).toBeTruthy();
    expect(getByText("Item With Children")).toBeTruthy();
    expect(getByText("Subitem 1")).toBeTruthy();
    expect(getByText("Subitem 2")).toBeTruthy();
  });
});
