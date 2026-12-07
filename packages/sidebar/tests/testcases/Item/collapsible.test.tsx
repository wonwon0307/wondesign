import { fireEvent, render } from "@testing-library/react";

import { SidebarItemRoot } from "@/Item/Root/Root";
import { SidebarItemHeader } from "@/Item/Header/Header";
import { SidebarItemSubitems } from "@/Item/Subitems/Subitems";
import { SidebarItemToggle } from "@/Item/Toggle/Toggle";
import { TestComponent } from "@tests/test-component";

function CollapsibleItem({
  icons = false,
  subitemsOnCollapse = "flatten",
}: {
  icons?: boolean;
  subitemsOnCollapse?: "hide" | "flatten";
}) {
  return (
    <SidebarItemRoot
      label="Collapsible Item"
      hasSubitems
      variant="collapsible"
      subitemsOnCollapse={subitemsOnCollapse}
    >
      <SidebarItemHeader
        href="/test"
        icon={icons && <span>Parent Icon</span>}
        right={<SidebarItemToggle data-testid="item-toggle" />}
      />
      <SidebarItemSubitems data-testid="subitems">
        <SidebarItemRoot label="Subitem 1" data-testid="subitem-1">
          <SidebarItemHeader
            href="/test/1"
            icon={icons && <span>Child Icon 1</span>}
          />
        </SidebarItemRoot>
        <SidebarItemRoot label="Subitem 2" data-testid="subitem-2">
          <SidebarItemHeader
            href="/test/2"
            icon={icons && <span>Child Icon 2</span>}
          />
        </SidebarItemRoot>
      </SidebarItemSubitems>
    </SidebarItemRoot>
  );
}

describe("SidebarItem - custom collapsible item", () => {
  it("renders collapsible subitems correctly", () => {
    const { getByTestId, getByText } = render(
      <TestComponent>
        <CollapsibleItem />
      </TestComponent>,
    );

    fireEvent.click(getByTestId("sidebar-toggle"));
    expect(getByText("Collapsible Item")).toBeTruthy();
    expect(getByTestId("item-toggle").dataset.state).toBe("closed");

    fireEvent.click(getByTestId("item-toggle"));
    expect(getByTestId("item-toggle").dataset.state).toBe("open");

    expect(getByTestId("subitems").tagName).toBe("UL");
    expect(getByTestId("subitem-1").tagName).toBe("LI");
    expect(getByTestId("subitem-2").tagName).toBe("LI");
  });

  it("renders in icon-mode (flatten) correctly", () => {
    const { getByTestId, getByText, queryByText } = render(
      <TestComponent collapse="icons">
        <CollapsibleItem icons />
      </TestComponent>,
    );

    expect(getByTestId("sidebar-toggle").dataset.state).toBe("collapsed");
    // icons should be on the page
    expect(getByText("Parent Icon")).toBeTruthy();
    expect(getByText("Child Icon 1")).toBeTruthy();
    expect(getByText("Child Icon 2")).toBeTruthy();
    // labels should not be on the page
    expect(queryByText("Collapsible Item")).toBeNull();
    expect(queryByText("Subitem 1")).toBeNull();
    expect(queryByText("Subitem 2")).toBeNull();
  });

  it("renders in icon-mode (hide) correctly", () => {
    const { getByTestId, getByText, queryByText } = render(
      <TestComponent collapse="icons">
        <CollapsibleItem icons subitemsOnCollapse="hide" />
      </TestComponent>,
    );

    expect(getByTestId("sidebar-toggle").dataset.state).toBe("collapsed");
    // parent icon should be on the page
    expect(getByText("Parent Icon")).toBeTruthy();
    // parent label should not be on the page
    expect(queryByText("Collapsible Item")).toBeNull();
    // children should be hidden
    expect(
      getByText("Child Icon 1").closest("ul")?.getAttribute("aria-hidden"),
    ).toBe("true");
    expect(
      getByText("Child Icon 2").closest("ul")?.getAttribute("aria-hidden"),
    ).toBe("true");
  });

  it("handles containsActive correctly", () => {
    const { getByTestId, rerender } = render(
      <TestComponent>
        <SidebarItemRoot label="Collapsible Item" hasSubitems>
          <SidebarItemHeader
            href="/test"
            right={<SidebarItemToggle data-testid="item-toggle" />}
          />
          <SidebarItemSubitems>
            <SidebarItemRoot label="Child Item">
              <SidebarItemHeader href="/test/1" />
            </SidebarItemRoot>
          </SidebarItemSubitems>
        </SidebarItemRoot>
      </TestComponent>,
    );

    const sidebarToggle = getByTestId("sidebar-toggle");
    fireEvent.click(sidebarToggle);
    expect(sidebarToggle.dataset.state).toBe("expanded");

    const itemToggle = getByTestId("item-toggle");
    expect(itemToggle.dataset.state).toBe("closed");

    rerender(
      <TestComponent>
        <SidebarItemRoot label="Collapsible Item" hasSubitems containsActive>
          <SidebarItemHeader
            href="/test"
            right={<SidebarItemToggle data-testid="item-toggle" />}
          />
          <SidebarItemSubitems>
            <SidebarItemRoot label="Child Item">
              <SidebarItemHeader href="/test/1" isActive />
            </SidebarItemRoot>
          </SidebarItemSubitems>
        </SidebarItemRoot>
      </TestComponent>,
    );

    // when containsActive switches on, collapsible should open
    expect(itemToggle.dataset.state).toBe("open");

    rerender(
      <TestComponent>
        <SidebarItemRoot label="Collapsible Item" hasSubitems>
          <SidebarItemHeader
            href="/test"
            right={<SidebarItemToggle data-testid="item-toggle" />}
          />
          <SidebarItemSubitems>
            <SidebarItemRoot label="Child Item">
              <SidebarItemHeader href="/test/1" />
            </SidebarItemRoot>
          </SidebarItemSubitems>
        </SidebarItemRoot>
      </TestComponent>,
    );

    // when containsActive switches off, collapsible should keep its previous state
    expect(itemToggle.dataset.state).toBe("open");
  });
});
