import { fireEvent, render } from "@testing-library/react";

import { SidebarProvider } from "@/contexts/Provider";
import { SidebarBody } from "@/Body/Body";
import { SidebarNav } from "@/Nav/Nav";
import { SidebarToggle } from "@/Toggle/Toggle";
import { SidebarItemRoot } from "@/Item/Root/Root";
import { SidebarItemHeader } from "@/Item/Header/Header";
import { SidebarItemSubitems } from "@/Item/Subitems/Subitems";
import { SidebarItemToggle } from "@/Item/Toggle/Toggle";

function TestComponent({
  children,
  collapse,
  subitemsOnCollapse = "flatten",
}: {
  children?: React.ReactNode;
  collapse?: "hide" | "icons" | "disable";
  subitemsOnCollapse?: "flatten" | "hide";
}) {
  return (
    <SidebarProvider collapse={collapse}>
      <SidebarBody>
        <SidebarNav>
          {children || (
            <>
              <SidebarItemRoot label="No Subitems Item">
                <SidebarItemHeader href="/i1" />
              </SidebarItemRoot>
              <SidebarItemRoot
                label="Flat Subitems"
                hasSubitems
                variant="flat"
                subitemsOnCollapse={subitemsOnCollapse}
              >
                <SidebarItemHeader href="/i2" />
                <SidebarItemSubitems data-testid="flat-subitems">
                  <span>Flat Subitem 1</span>
                  <span>Flat Subitem 2</span>
                </SidebarItemSubitems>
              </SidebarItemRoot>
              <SidebarItemRoot
                label="Collapsible Subitems"
                hasSubitems
                variant="collapsible"
                subitemsOnCollapse={subitemsOnCollapse}
              >
                <SidebarItemHeader
                  href="/i2"
                  icon={<SidebarItemToggle data-testid="item-toggle" />}
                />
                <SidebarItemSubitems data-testid="collapsible-subitems">
                  <span>Collapsible Subitem 1</span>
                  <span>Collapsible Subitem 2</span>
                </SidebarItemSubitems>
              </SidebarItemRoot>
            </>
          )}
        </SidebarNav>
      </SidebarBody>
      <SidebarToggle data-testid="sidebar-toggle" />
    </SidebarProvider>
  );
}

describe("SidebarItem - customized item components", () => {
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

  it("shows subitems in icon mode correctly", () => {
    const { getByTestId } = render(<TestComponent collapse="icons" />);

    const toggle = getByTestId("sidebar-toggle");
    const flatSubitems = getByTestId("flat-subitems");
    const collapsibleSubitems = getByTestId("collapsible-subitems");

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    expect(flatSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.dataset.state).toBe("closed");

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("collapsed");
    expect(collapsibleSubitems.dataset.state).toBe("open");
    expect(flatSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.getAttribute("aria-hidden")).toBe("false");
    // collapsible toggle should not work
    fireEvent.click(getByTestId("item-toggle"));
    expect(collapsibleSubitems.dataset.state).toBe("open");

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    expect(collapsibleSubitems.dataset.state).toBe("closed");
  });

  it("hides subitems in icon mode + hide", () => {
    const { getByTestId } = render(
      <TestComponent collapse="icons" subitemsOnCollapse="hide" />,
    );

    const toggle = getByTestId("sidebar-toggle");
    const flatSubitems = getByTestId("flat-subitems");
    const collapsibleSubitems = getByTestId("collapsible-subitems");

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    expect(flatSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.getAttribute("aria-hidden")).toBe("false");
    expect(collapsibleSubitems.dataset.state).toBe("closed");

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("collapsed");
    expect(flatSubitems.getAttribute("aria-hidden")).toBe("true");
    expect(collapsibleSubitems.getAttribute("aria-hidden")).toBe("true");
    expect(collapsibleSubitems.dataset.state).toBe("closed");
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
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");

    expect(queryByTestId("item-toggle")).toBeNull();
    expect(queryByText("Child")).toBeNull();
  });

  it("should warn on console if icon is not provided in collapse-to-icons mode", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});

    render(
      <TestComponent collapse="icons">
        <SidebarItemRoot label="Link">
          <SidebarItemHeader href="#" data-testid="flat-header" />
        </SidebarItemRoot>
      </TestComponent>,
    );

    expect(console.warn).toHaveBeenCalledWith(
      expect.stringContaining(
        "SidebarItem: 'icon' prop is required when sidebar collapse is 'icons'.",
      ),
    );

    vi.restoreAllMocks();
  });
});
