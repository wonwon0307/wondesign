import { fireEvent, render } from "@testing-library/react";

import { SidebarProvider } from "@/contexts/Provider";
import { SidebarBody } from "@/Body/Body";
import { SidebarNav } from "@/Nav/Nav";
import { SidebarToggle } from "@/Toggle/Toggle";
import { SidebarGroupRoot } from "@/Group/Root/Root";
import { SidebarGroupHeader } from "@/Group/Header/Header";
import { SidebarGroupSubitems } from "@/Group/Subitems/Subitems";
import { SidebarGroupToggle } from "@/Group/Toggle/Toggle";

function TestComponent({
  children,
  collapse,
  subitemsOnCollapse = "hide",
}: {
  children?: React.ReactNode;
  collapse?: "hide" | "icons" | "disable";
  subitemsOnCollapse?: "hide" | "flatten";
}) {
  return (
    <SidebarProvider collapse={collapse}>
      <SidebarBody>
        <SidebarNav>
          {children || (
            <>
              <SidebarGroupRoot
                variant="flat"
                subitemsOnCollapse={subitemsOnCollapse}
              >
                <SidebarGroupHeader data-testid="flat-header">
                  Flat Group
                </SidebarGroupHeader>
                <SidebarGroupSubitems data-testid="flat-subitems">
                  <span>Flat Group Item 1</span>
                  <span>Flat Group Item 2</span>
                </SidebarGroupSubitems>
              </SidebarGroupRoot>
              <SidebarGroupRoot
                variant="collapsible"
                subitemsOnCollapse={subitemsOnCollapse}
              >
                <SidebarGroupHeader data-testid="collapsible-header">
                  Collapsible Group
                  <SidebarGroupToggle
                    overlay
                    data-testid="collapsible-toggle"
                  />
                </SidebarGroupHeader>
                <SidebarGroupSubitems data-testid="collapsible-subitems">
                  <span>Collapsible Group Item 1</span>
                  <span>Collapsible Group Item 2</span>
                </SidebarGroupSubitems>
              </SidebarGroupRoot>
            </>
          )}
        </SidebarNav>
      </SidebarBody>
      <SidebarToggle data-testid="sidebar-toggle" />
    </SidebarProvider>
  );
}

describe("SidebarGroup - customized group components", () => {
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

  it("hides groups in icon mode correctly", () => {
    const { getByTestId } = render(<TestComponent collapse="icons" />);

    const toggle = getByTestId("sidebar-toggle");
    expect(toggle.dataset.state).toBe("collapsed");

    expect(getByTestId("flat-header").getAttribute("aria-hidden")).toBe("true");
    expect(getByTestId("flat-subitems").getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(getByTestId("collapsible-header").getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(
      getByTestId("collapsible-subitems").getAttribute("aria-hidden"),
    ).toBe("true");
  });

  it("shows subitems only in icon mode + flatten", () => {
    const { getByTestId } = render(
      <TestComponent collapse="icons" subitemsOnCollapse="flatten" />,
    );

    const toggle = getByTestId("sidebar-toggle");
    const flatHeader = getByTestId("flat-header");
    const flatSubitems = getByTestId("flat-subitems");
    const collapsibleHeader = getByTestId("collapsible-header");
    const collapsibleSubitems = getByTestId("collapsible-subitems");

    // collapsible이 닫혀있는 상태에서 sidebar가 collapse가 되어도 subitems는 열려야 한다
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    expect(flatHeader.getAttribute("aria-hidden")).toBe("false");
    expect(flatSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleHeader.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.dataset.state).toBe("closed");

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("collapsed");
    expect(flatHeader.getAttribute("aria-hidden")).toBe("true");
    expect(flatSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleHeader.getAttribute("aria-hidden")).toBe("true");
    expect(collapsibleSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.dataset.state).toBe("open");

    // sidebar가 다시 열리면, 기존 collapsible의 state가 돌아온다
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    expect(collapsibleSubitems.dataset.state).toBe("closed");
  });

  it("should not toggle group in icon mode", () => {
    const { getByTestId } = render(
      <TestComponent collapse="icons">
        <SidebarGroupRoot variant="collapsible" subitemsOnCollapse="flatten">
          <SidebarGroupHeader data-testid="group-header">
            Collapsible Group
          </SidebarGroupHeader>
          <SidebarGroupToggle data-testid="group-toggle" />
          <SidebarGroupSubitems data-testid="group-subitems">
            <span>Item 1</span>
            <span>Item 2</span>
          </SidebarGroupSubitems>
        </SidebarGroupRoot>
      </TestComponent>,
    );

    expect(getByTestId("sidebar-toggle").dataset.state).toBe("collapsed");

    expect(getByTestId("group-header").getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(getByTestId("group-subitems").getAttribute("aria-hidden")).toBe(
      "false",
    );

    // toggle shouldn't work
    fireEvent.click(getByTestId("group-toggle"));
    expect(getByTestId("group-header").getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(getByTestId("group-subitems").getAttribute("aria-hidden")).toBe(
      "false",
    );
  });
});
