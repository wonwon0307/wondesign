import { render } from "@testing-library/react";

import { TestComponent } from "./test-component";

describe("useBackgroundInert", () => {
  it("correctly sets all background elements to inert", () => {
    const { getByTestId, rerender } = render(
      <div>
        <TestComponent enabled={true}>
          <div data-testid="inner-div" />
        </TestComponent>
        <div data-testid="outside-div" />
      </div>,
    );
    const outsideDiv = getByTestId("outside-div");
    const innerDiv = getByTestId("inner-div");
    expect(outsideDiv.hasAttribute("inert")).toBe(true);
    expect(innerDiv.hasAttribute("inert")).toBe(false);
    expect(outsideDiv.getAttribute("data-wondesign-inert")).toBeTruthy();

    // should clear when it is turned off
    rerender(
      <div>
        <TestComponent enabled={false}>
          <div data-testid="inner-div" />
          <button data-testid="inner-button" />
        </TestComponent>
        <div data-testid="outside-div" />
        <button data-testid="outside-button" />
      </div>,
    );
    expect(outsideDiv.hasAttribute("inert")).toBe(false);
    expect(outsideDiv.getAttribute("data-wondesign-inert")).toBeFalsy();
  });

  it("should ignore already-inert elements", () => {
    const { getByTestId, rerender } = render(
      <div>
        <TestComponent enabled={true}>
          <div data-testid="inner-div" />
        </TestComponent>
        <div data-testid="outside-div" inert />
      </div>,
    );

    const innerDiv = getByTestId("inner-div");
    const outsideDiv = getByTestId("outside-div");

    expect(innerDiv.hasAttribute("inert")).toBe(false);
    expect(outsideDiv.hasAttribute("inert")).toBe(true);

    rerender(
      <div>
        <TestComponent enabled={false}>
          <div data-testid="inner-div" />
        </TestComponent>
        <div data-testid="outside-div" inert />
      </div>,
    );

    expect(innerDiv.hasAttribute("inert")).toBe(false);
    expect(outsideDiv.hasAttribute("inert")).toBe(true);
  });
});
