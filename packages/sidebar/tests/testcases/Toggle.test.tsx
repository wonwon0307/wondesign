import { render } from "@testing-library/react";

import { SidebarProvider } from "@/contexts/Provider";
import { SidebarToggle } from "@/Toggle/Toggle";

vi.mock("@wondesign/headless/Tooltip", () => ({
  TooltipProvider: ({
    children,
    placement,
  }: {
    children: React.ReactNode;
    placement?: string;
  }) => (
    <div data-testid="tooltip" data-placement={placement}>
      {children}
    </div>
  ),
  TooltipTrigger: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  TooltipContent: () => <div />,
  TooltipArrow: () => <div />,
  useTooltip: () => ({
    isOpen: false,
    content: { x: 0, y: 0 },
    arrow: { x: 0, y: 0 },
  }),
}));

describe("SidebarToggle", () => {
  it("renders the default toggle correctly", () => {
    const { getByTestId } = render(
      <SidebarProvider>
        <SidebarToggle data-testid="sidebar-toggle" />
      </SidebarProvider>,
    );

    // the default toggle is wrapped by tooltip
    expect(getByTestId("sidebar-toggle")).toBeTruthy();

    const tooltip = getByTestId("tooltip");
    expect(tooltip).toBeTruthy();
    expect(tooltip.dataset.placement).toBe("right");
  });

  it("renders the tooltip on the left when sidebar is on the right side", () => {
    const { getByTestId } = render(
      <SidebarProvider side="right">
        <SidebarToggle data-testid="sidebar-toggle" />
      </SidebarProvider>,
    );

    // the default toggle is wrapped by tooltip
    expect(getByTestId("sidebar-toggle")).toBeTruthy();

    const tooltip = getByTestId("tooltip");
    expect(tooltip).toBeTruthy();
    expect(tooltip.dataset.placement).toBe("left");
  });

  it("renders custom toggle correctly", () => {
    const { getByTestId, queryByTestId } = render(
      <SidebarProvider>
        <SidebarToggle reset asChild data-testid="custom-toggle">
          <button>Custom</button>
        </SidebarToggle>
      </SidebarProvider>,
    );

    expect(getByTestId("custom-toggle")).toBeTruthy();
    expect(queryByTestId("tooltip")).toBeNull();
  });
});
