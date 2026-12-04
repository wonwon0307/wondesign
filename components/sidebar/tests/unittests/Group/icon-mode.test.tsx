import { fireEvent, render } from "@testing-library/react";

import { SidebarGroupRoot } from "@/Group/Root/Root";
import { SidebarGroupHeader } from "@/Group/Header/Header";
import { SidebarGroupSubitems } from "@/Group/Subitems/Subitems";
import { SidebarGroupToggle } from "@/Group/Toggle/Toggle";
import { TestComponent } from "./test-component";

describe("SidebarGroup - icon mode usage", () => {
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
