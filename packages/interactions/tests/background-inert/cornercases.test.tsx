import { render, renderHook } from "@testing-library/react";

import { useBackgroundInert } from "@/background-inert/useBackgroundInert";
import { TestComponent } from "./test-component";

describe("useBackgroundInert - cornercases", () => {
  it("should handle nested containers correctly", () => {
    const { getByTestId, rerender } = render(
      <div>
        <TestComponent enabled={true}>
          <TestComponent enabled={true}>
            <div data-testid="innermost-div" />
          </TestComponent>
          <div data-testid="middle-div" />
        </TestComponent>
        <div data-testid="outside-div" />
      </div>,
    );

    const innerDiv = getByTestId("innermost-div");
    const middleDiv = getByTestId("middle-div");
    const outsideDiv = getByTestId("outside-div");

    expect(innerDiv.hasAttribute("inert")).toBe(false);
    expect(middleDiv.hasAttribute("inert")).toBe(true);
    expect(outsideDiv.hasAttribute("inert")).toBe(true);

    rerender(
      <div>
        <TestComponent enabled={false}>
          <TestComponent enabled={true}>
            <div data-testid="innermost-div" />
          </TestComponent>
          <div data-testid="middle-div" />
        </TestComponent>
        <div data-testid="outside-div" />
      </div>,
    );

    expect(innerDiv.hasAttribute("inert")).toBe(false);
    expect(middleDiv.hasAttribute("inert")).toBe(true);
    expect(outsideDiv.hasAttribute("inert")).toBe(true);

    rerender(
      <div>
        <TestComponent enabled={false}>
          <TestComponent enabled={false}>
            <div data-testid="innermost-div" />
          </TestComponent>
          <div data-testid="middle-div" />
        </TestComponent>
        <div data-testid="outside-div" />
      </div>,
    );

    expect(innerDiv.hasAttribute("inert")).toBe(false);
    expect(middleDiv.hasAttribute("inert")).toBe(false);
    expect(outsideDiv.hasAttribute("inert")).toBe(false);
  });

  it("should gracefully handle no parent or null containerRef", () => {
    const containerRef = { current: document.documentElement };
    expect(() =>
      renderHook(() => useBackgroundInert(containerRef, { enabled: true })),
    ).not.toThrow();
    expect(document.querySelectorAll("[inert]")).toHaveLength(0);

    const nullContainerRef = { current: null };
    expect(() =>
      renderHook(() => useBackgroundInert(nullContainerRef, { enabled: true })),
    ).not.toThrow();
    expect(document.querySelectorAll("[inert]")).toHaveLength(0);
  });
});
