import { fireEvent, render } from "@testing-library/react";

import { SidebarItemRoot } from "@/Item/Root/Root";
import { SidebarItemHeader } from "@/Item/Header/Header";
import { SidebarItemSubitems } from "@/Item/Subitems/Subitems";
import { SidebarItemToggle } from "@/Item/Toggle/Toggle";
import { TestComponent } from "./test-component";

describe("SidebarItem - basic usage", () => {
  it("renders items correctly", () => {
    const { getByTestId, getByText } = render(<TestComponent />);

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");

    expect(getByText("No Subitems Item")).toBeTruthy();
    expect(getByText("Flat Subitems")).toBeTruthy();
    expect(getByText("Flat Subitem 1")).toBeTruthy();
    expect(getByText("Flat Subitem 2")).toBeTruthy();
    expect(getByText("Collapsible Subitems")).toBeTruthy();
    expect(getByText("Collapsible Subitem 1")).toBeTruthy();
    expect(getByText("Collapsible Subitem 2")).toBeTruthy();

    const collapsibleSubitems = getByTestId("collapsible-subitems");
    expect(collapsibleSubitems).toBeTruthy();
    expect(collapsibleSubitems.dataset.state).toBe("closed");

    fireEvent.click(getByTestId("item-toggle"));
    expect(collapsibleSubitems.dataset.state).toBe("open");
  });

  it("renders nested items correctly", () => {
    const { getByTestId } = render(
      <TestComponent>
        <SidebarItemRoot
          label="Parent Item"
          hasSubitems
          data-testid="parent-item"
        >
          <SidebarItemHeader href="/parent" />
          <SidebarItemSubitems>
            <SidebarItemRoot label="Child Item" data-testid="child item">
              <SidebarItemHeader href="/child" />
            </SidebarItemRoot>
          </SidebarItemSubitems>
        </SidebarItemRoot>
      </TestComponent>,
    );

    fireEvent.click(getByTestId("sidebar-toggle"));

    const parent = getByTestId("parent-item");
    expect(parent).toBeTruthy();
    expect(parent.tagName).toBe("DIV");

    const child = getByTestId("child item");
    expect(child).toBeTruthy();
    expect(child.tagName).toBe("LI");
  });

  it("gracefully handles misconfigured items", () => {
    // subitem이 없는데 있다고 잘못 설정된 경우 +
    // subitem이 있는데 없다고 잘못 설정된 경우
    const { getByTestId, queryByTestId, queryByText } = render(
      <TestComponent>
        <SidebarItemRoot label="Misconfigured Item 1" hasSubitems>
          <SidebarItemHeader href="/misconfigured1" />
        </SidebarItemRoot>
        <SidebarItemRoot label="Misconfigured Item 2">
          <SidebarItemHeader
            href="/misconfigured2"
            right={<SidebarItemToggle data-testid="item-toggle" />}
          />
          <SidebarItemSubitems>
            <li>Child</li>
          </SidebarItemSubitems>
        </SidebarItemRoot>
        <SidebarItemRoot
          label="Misconfigured Item 3"
          hasSubitems
          variant="flat"
        >
          <SidebarItemHeader
            href="/misconfigured2"
            right={<SidebarItemToggle data-testid="item-toggle-2" />}
          />
          <SidebarItemSubitems>
            <li>Child 2</li>
          </SidebarItemSubitems>
        </SidebarItemRoot>
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");

    expect(queryByTestId("item-toggle")).toBeNull();
    expect(queryByTestId("item-toggle-2")).toBeNull();
    expect(queryByText("Child")).toBeNull();
  });
});
