import { fireEvent, render } from "@testing-library/react";

import { TestComponent } from "./test-component";

describe("useArrowNavigation - corner cases", () => {
  it("ignores keys pressed with Alt, Ctrl or Meta", () => {
    const { getByTestId } = render(<TestComponent enabled />);

    const item1 = getByTestId("item1");

    item1.focus();
    fireEvent.keyDown(item1, { key: "ArrowRight", altKey: true });
    expect(document.activeElement).toBe(item1);
    fireEvent.keyDown(item1, { key: "ArrowRight", ctrlKey: true });
    expect(document.activeElement).toBe(item1);
    fireEvent.keyDown(item1, { key: "End", metaKey: true });
    expect(document.activeElement).toBe(item1);
  });

  it("ignores silently when no items are present", () => {
    const { getByTestId } = render(
      <TestComponent enabled>No Items</TestComponent>,
    );

    const list = getByTestId("list");

    fireEvent.keyDown(list, { key: "ArrowRight" });
  });

  it("ignores silently if current item is not focusable", () => {
    const { getByTestId } = render(
      <TestComponent enabled>
        <button role="item" aria-disabled="true" data-testid="item1">
          Item 1
        </button>
        <button role="item" data-testid="item2">
          Item 2
        </button>
      </TestComponent>,
    );

    const item1 = getByTestId("item1");

    item1.focus();
    fireEvent.keyDown(item1, { key: "ArrowRight" });
    expect(document.activeElement).toBe(item1);
  });
});
