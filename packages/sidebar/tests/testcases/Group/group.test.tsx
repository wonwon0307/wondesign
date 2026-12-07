import { fireEvent, render } from "@testing-library/react";

import { SidebarGroup } from "@/Group/Group";
import { SidebarItem } from "@/Item/Item";
import { TestComponent } from "@tests/test-component";

describe("SidebarGroup - ready made group", () => {
  it("should render the group correctly", () => {
    const { getByTestId, getByText } = render(
      <TestComponent>
        <SidebarGroup label="Group">
          <SidebarItem href="/test" label="Test" />
        </SidebarGroup>
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");

    expect(getByText("Group")).toBeTruthy();
    expect(getByText("Test")).toBeTruthy();
  });

  it("should render children only in icon mode (flatten)", () => {
    const { getByTestId, getByText } = render(
      <TestComponent collapse="icons">
        <SidebarGroup
          label="Parent Group"
          subitemsOnCollapse="flatten"
          data-testid="parent-group"
        >
          <SidebarItem href="/test1" label="Test 1" icon={<span />} />
          <SidebarGroup
            label="Child Group"
            subitemsOnCollapse="flatten"
            data-testid="child-group"
          >
            <SidebarItem href="/test2" label="Test 2" icon={<span />} />
          </SidebarGroup>
        </SidebarGroup>
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");

    // shows everything when expanded
    const parentGroup = getByTestId("parent-group");
    const parentLabel = getByText("Parent Group");
    const childGroup = getByTestId("child-group");
    const childLabel = getByText("Child Group");
    expect(parentLabel.parentElement?.getAttribute("aria-hidden")).toBe(
      "false",
    );
    expect(childLabel.parentElement?.getAttribute("aria-hidden")).toBe("false");
    // check children by checking ul's
    expect(parentGroup.querySelector("ul")?.getAttribute("aria-hidden")).toBe(
      "false",
    );
    expect(childGroup.querySelector("ul")?.getAttribute("aria-hidden")).toBe(
      "false",
    );

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("collapsed");

    // hide headers when collapsed
    expect(parentLabel.parentElement?.getAttribute("aria-hidden")).toBe("true");
    expect(childLabel.parentElement?.getAttribute("aria-hidden")).toBe("true");
    // subitems are still visible
    expect(parentGroup.querySelector("ul")?.getAttribute("aria-hidden")).toBe(
      "false",
    );
    expect(childGroup.querySelector("ul")?.getAttribute("aria-hidden")).toBe(
      "false",
    );
  });

  it("should hide headers and subitems in icon mode (hide)", () => {
    const { getByTestId, getByText } = render(
      <TestComponent collapse="icons">
        <SidebarGroup
          label="Parent Group"
          subitemsOnCollapse="hide"
          data-testid="parent-group"
        >
          <SidebarItem href="/test1" label="Test 1" icon={<span />} />
          <SidebarGroup
            label="Child Group"
            subitemsOnCollapse="hide"
            data-testid="child-group"
          >
            <SidebarItem href="/test2" label="Test 2" icon={<span />} />
          </SidebarGroup>
        </SidebarGroup>
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");

    // shows everything when expanded
    const parentGroup = getByTestId("parent-group");
    const parentLabel = getByText("Parent Group");
    const childGroup = getByTestId("child-group");
    const childLabel = getByText("Child Group");
    expect(parentLabel.parentElement?.getAttribute("aria-hidden")).toBe(
      "false",
    );
    expect(childLabel.parentElement?.getAttribute("aria-hidden")).toBe("false");
    // check children by checking ul's
    expect(parentGroup.querySelector("ul")?.getAttribute("aria-hidden")).toBe(
      "false",
    );
    expect(childGroup.querySelector("ul")?.getAttribute("aria-hidden")).toBe(
      "false",
    );

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("collapsed");

    // hide headers when collapsed
    expect(parentLabel.parentElement?.getAttribute("aria-hidden")).toBe("true");
    expect(childLabel.parentElement?.getAttribute("aria-hidden")).toBe("true");
    // subitems are still visible
    expect(parentGroup.querySelector("ul")?.getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(childGroup.querySelector("ul")?.getAttribute("aria-hidden")).toBe(
      "true",
    );
  });
});
