import { fireEvent, render } from "@testing-library/react";

import { SidebarItemRoot } from "@/Item/Root/Root";
import { SidebarItemHeader } from "@/Item/Header/Header";
import { SidebarItemSubitems } from "@/Item/Subitems/Subitems";
import { TestComponent } from "@tests/test-component";

describe("SidebarItem - custom flat item", () => {
  it("renders custom flat items correctly", () => {
    const { getByTestId, getByText } = render(
      <TestComponent>
        <SidebarItemRoot label="Flat Item" hasSubitems>
          <SidebarItemHeader href="/flat">Flat Item</SidebarItemHeader>
          <SidebarItemSubitems>
            <SidebarItemHeader href="/flat/1">Flat Item 1</SidebarItemHeader>
            <SidebarItemHeader href="/flat/2">Flat Item 2</SidebarItemHeader>
          </SidebarItemSubitems>
        </SidebarItemRoot>
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");

    expect(getByText("Flat Item 1")).toBeTruthy();
    expect(getByText("Flat Item 2")).toBeTruthy();
  });

  it("renders in icon-mode (flatten) correctly", () => {
    const { getByTestId, getByText, queryByText } = render(
      <TestComponent collapse="icons">
        <SidebarItemRoot label="Flat Item" hasSubitems>
          <SidebarItemHeader href="/flat" icon={<span>Parent Icon</span>} />
          <SidebarItemSubitems>
            <SidebarItemRoot label="Child Item 1">
              <SidebarItemHeader
                href="/flat/1"
                icon={<span>Child Icon 1</span>}
              />
            </SidebarItemRoot>
            <SidebarItemRoot label="Child Item 2">
              <SidebarItemHeader
                href="/flat/2"
                icon={<span>Child Icon 2</span>}
              />
            </SidebarItemRoot>
          </SidebarItemSubitems>
        </SidebarItemRoot>
      </TestComponent>,
    );

    expect(getByTestId("sidebar-toggle").dataset.state).toBe("collapsed");
    // icons should be on the page
    expect(getByText("Parent Icon")).toBeTruthy();
    expect(getByText("Child Icon 1")).toBeTruthy();
    expect(getByText("Child Icon 2")).toBeTruthy();
    // labels should not be on the page
    expect(queryByText("Flat Item")).toBeNull();
    expect(queryByText("Flat Item 1")).toBeNull();
    expect(queryByText("Flat Item 2")).toBeNull();
  });

  it("renders in icon-mode (hide) correctly", () => {
    const { getByTestId, getByText, queryByText } = render(
      <TestComponent collapse="icons">
        <SidebarItemRoot
          label="Flat Item"
          hasSubitems
          subitemsOnCollapse="hide"
        >
          <SidebarItemHeader href="/flat" icon={<span>Parent Icon</span>} />
          <SidebarItemSubitems>
            <SidebarItemRoot label="Child Item 1">
              <SidebarItemHeader
                href="/flat/1"
                icon={<span>Child Icon 1</span>}
              />
            </SidebarItemRoot>
            <SidebarItemRoot label="Child Item 2">
              <SidebarItemHeader
                href="/flat/2"
                icon={<span>Child Icon 2</span>}
              />
            </SidebarItemRoot>
          </SidebarItemSubitems>
        </SidebarItemRoot>
      </TestComponent>,
    );

    expect(getByTestId("sidebar-toggle").dataset.state).toBe("collapsed");
    // parent icon should be on the page
    expect(getByText("Parent Icon")).toBeTruthy();
    // parent label should not be on the page
    expect(queryByText("Flat Item")).toBeNull();
    // children should be hidden
    expect(
      getByText("Child Icon 1").closest("ul")?.getAttribute("aria-hidden"),
    ).toBe("true");
    expect(
      getByText("Child Icon 2").closest("ul")?.getAttribute("aria-hidden"),
    ).toBe("true");
  });
});
