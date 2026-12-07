import { fireEvent, render } from "@testing-library/react";

import { SidebarGroupRoot } from "@/Group/Root/Root";
import { SidebarGroupHeader } from "@/Group/Header/Header";
import { SidebarGroupSubitems } from "@/Group/Subitems/Subitems";
import { SidebarGroupToggle } from "@/Group/Toggle/Toggle";
import { TestComponent } from "./test-component";

describe("SidebarGroup - basic usage", () => {
  it("renders both flat and collapsible groups", () => {
    const { getByText, getByTestId, queryByText } = render(<TestComponent />);

    // hidden initially
    expect(queryByText("Collapsible Group")).toBeNull();
    expect(queryByText("Flat Group")).toBeNull();

    fireEvent.click(getByTestId("sidebar-toggle"));

    // Check for flat group items
    expect(getByText("Collapsible Group")).toBeTruthy();
    expect(getByText("Flat Group")).toBeTruthy();
    expect(getByText("Flat Group Item 1")).toBeTruthy();
    expect(getByText("Flat Group Item 2")).toBeTruthy();
    expect(getByText("Collapsible Group Item 1")).toBeTruthy();
    expect(getByText("Collapsible Group Item 2")).toBeTruthy();

    const collapsibleToggle = getByTestId("collapsible-toggle");
    expect(collapsibleToggle).toBeTruthy();
    expect(collapsibleToggle.dataset.state).toBe("closed");

    fireEvent.click(collapsibleToggle);
    expect(collapsibleToggle.dataset.state).toBe("open");
  });

  it("renders nested groups correctly", () => {
    const { getByTestId } = render(
      <TestComponent>
        <SidebarGroupRoot variant="flat" data-testid="parent-group">
          <SidebarGroupHeader>Parent Group</SidebarGroupHeader>
          <SidebarGroupSubitems>
            <SidebarGroupRoot variant="flat" data-testid="child-group">
              <SidebarGroupHeader>Child Group</SidebarGroupHeader>
              <SidebarGroupSubitems>
                <span>Child Group Item 1</span>
                <span>Child Group Item 2</span>
              </SidebarGroupSubitems>
            </SidebarGroupRoot>
          </SidebarGroupSubitems>
        </SidebarGroupRoot>
      </TestComponent>,
    );

    fireEvent.click(getByTestId("sidebar-toggle"));

    const parent = getByTestId("parent-group");
    expect(parent).toBeTruthy();
    expect(parent.tagName).toBe("DIV");

    const child = getByTestId("child-group");
    expect(child).toBeTruthy();
    expect(child.tagName).toBe("LI");
  });

  it("gracefully handles toggle in flat group", () => {
    const { getByTestId, queryByTestId } = render(
      <TestComponent>
        <SidebarGroupRoot variant="flat">
          <SidebarGroupHeader>Flat Group</SidebarGroupHeader>
          <SidebarGroupToggle data-testid="flat-toggle" />
          <SidebarGroupSubitems>
            <span>Flat Group Item 1</span>
            <span>Flat Group Item 2</span>
          </SidebarGroupSubitems>
        </SidebarGroupRoot>
      </TestComponent>,
    );

    const sidebarToggle = getByTestId("sidebar-toggle");
    fireEvent.click(sidebarToggle);
    expect(sidebarToggle.dataset.state).toBe("expanded");

    expect(queryByTestId("flat-toggle")).toBeNull();
  });
});
