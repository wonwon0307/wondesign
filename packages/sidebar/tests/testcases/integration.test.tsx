import { fireEvent, render } from "@testing-library/react";

import { SidebarHeader } from "@/Header/Header";
import { SidebarNav } from "@/Nav/Nav";
import { SidebarFooter } from "@/Footer/Footer";
import { SidebarItem } from "@/Item/Item";
import { TestComponent } from "@tests/test-component";

describe("Sidebar - integration tests", () => {
  it("renders the sidebar in aside when scope is app", () => {
    const { container, getByTestId } = render(
      <TestComponent scope="app" keepMounted>
        <SidebarItem href="/test" label="Test" />
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    expect(container.querySelector("aside")).toBeTruthy();
  });

  it("renders the sidebar in div when scope is page", () => {
    const { container, getByTestId } = render(
      <TestComponent scope="page" keepMounted>
        <SidebarItem href="/test" label="Test" />
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    expect(container.querySelector("aside")).not.toBeTruthy();
  });

  it("renders with header and footer correctly", () => {
    const { getByTestId, getByText } = render(
      <TestComponent reset>
        <SidebarHeader>Header</SidebarHeader>
        <SidebarNav>
          <SidebarItem href="/test" label="Test" />
        </SidebarNav>
        <SidebarFooter>Footer</SidebarFooter>
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    expect(getByText("Header")).toBeTruthy();
    expect(getByText("Footer")).toBeTruthy();
    expect(getByText("Test")).toBeTruthy();
  });

  it("renders with header and footer in icon mode correctly", () => {
    const { getByTestId, getByText, queryByText } = render(
      <TestComponent reset collapse="icons">
        <SidebarHeader collapsed={<span>Collapsed Header</span>}>
          Header
        </SidebarHeader>
        <SidebarNav>
          <SidebarItem href="/test" label="Test" icon={<span>Icon</span>} />
        </SidebarNav>
        <SidebarFooter collapsed={<span>Collapsed Footer</span>}>
          Footer
        </SidebarFooter>
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
    // header and footer should render children only when expanded
    expect(getByText("Header")).toBeTruthy();
    expect(queryByText("Collapsed Header")).not.toBeTruthy();
    expect(getByText("Footer")).toBeTruthy();
    expect(queryByText("Collapsed Footer")).not.toBeTruthy();
    // item should render both when expanded
    expect(getByText("Test")).toBeTruthy();
    expect(getByText("Icon")).toBeTruthy();

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("collapsed");
    // header and footer should only render collapsed content when collapsed
    expect(queryByText("Header")).not.toBeTruthy();
    expect(getByText("Collapsed Header")).toBeTruthy();
    expect(queryByText("Footer")).not.toBeTruthy();
    expect(getByText("Collapsed Footer")).toBeTruthy();
    // item should only render icon when collapsed
    expect(queryByText("Test")).not.toBeTruthy();
    expect(getByText("Icon")).toBeTruthy();
  });

  it("should handle sidebar with shortkey", () => {
    const { getByTestId } = render(
      <TestComponent shortkey="Control+B">
        <SidebarItem href="/test" label="Test" />
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    expect(toggle.dataset.state).toBe("closed");
    expect(toggle.getAttribute("aria-keyshortcuts")).toBe("Control+B");

    fireEvent.keyDown(document, { code: "KeyB", ctrlKey: true });
    expect(toggle.dataset.state).toBe("expanded");

    fireEvent.keyDown(document, { code: "KeyB", ctrlKey: true });
    expect(toggle.dataset.state).toBe("closed");
  });

  it("should not collapse the sidebar when collapse is disabled", () => {
    const { getByTestId } = render(
      <TestComponent collapse="disable">
        <SidebarItem href="/test" label="Test" />
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");
  });

  it("handles mobile view correctly", () => {
    const { container, getByTestId, rerender } = render(
      <TestComponent keepMounted>
        <SidebarItem href="/test" label="Test" />
      </TestComponent>,
    );

    const toggle = getByTestId("sidebar-toggle");
    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("expanded");

    const body = container.querySelector("aside");
    expect(body).toBeTruthy();
    expect(body?.dataset.device).toBe("desktop");

    rerender(
      <TestComponent keepMounted isMobile>
        <SidebarItem href="/test" label="Test" />
      </TestComponent>,
    );
    expect(body?.dataset.device).toBe("mobile");
    expect(toggle.dataset.state).toBe("closed");

    // when screen switches from mobile to desktop
    // the sidebar should expand
    rerender(
      <TestComponent keepMounted>
        <SidebarItem href="/test" label="Test" />
      </TestComponent>,
    );
    expect(body?.dataset.device).toBe("desktop");
    expect(toggle.dataset.state).toBe("expanded");
  });
});
