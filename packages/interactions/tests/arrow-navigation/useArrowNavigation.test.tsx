import { fireEvent, render } from "@testing-library/react";

import { TestComponent } from "./test-component";

describe("useArrowNavigation", () => {
  it("handles key navigation in horizontal orientation correctly", () => {
    const { getByTestId } = render(<TestComponent enabled />);

    const item1 = getByTestId("item1");
    const item3 = getByTestId("item3");

    item1.focus();
    fireEvent.keyDown(item1, { key: "ArrowRight" });
    // item2 is disabled and excluded, so focus skips straight to item3
    expect(document.activeElement).toBe(item3);
    // should not loop
    fireEvent.keyDown(item3, { key: "ArrowRight" });
    expect(document.activeElement).toBe(item3);

    fireEvent.keyDown(item3, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(item1);
    // should not loop
    fireEvent.keyDown(item1, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(item1);

    // should jump to first/last item on Home/End
    fireEvent.keyDown(item1, { key: "End" });
    expect(document.activeElement).toBe(item3);

    fireEvent.keyDown(item3, { key: "Home" });
    expect(document.activeElement).toBe(item1);

    // does nothing on up/down keys
    fireEvent.keyDown(item1, { key: "ArrowDown" });
    expect(document.activeElement).toBe(item1);
    fireEvent.keyDown(item1, { key: "ArrowUp" });
    expect(document.activeElement).toBe(item1);
  });

  it("handles key navigation in vertical orientation correctly", () => {
    const { getByTestId } = render(
      <TestComponent orientation="vertical" enabled />,
    );

    const item1 = getByTestId("item1");
    const item3 = getByTestId("item3");

    item1.focus();
    fireEvent.keyDown(item1, { key: "ArrowDown" });
    expect(document.activeElement).toBe(item3);

    fireEvent.keyDown(item3, { key: "ArrowUp" });
    expect(document.activeElement).toBe(item1);

    // horizontal keys should be ignored in vertical orientation
    fireEvent.keyDown(item1, { key: "ArrowRight" });
    expect(document.activeElement).toBe(item1);
    fireEvent.keyDown(item1, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(item1);

    // does nothing on Home/End keys in vertical orientation
    fireEvent.keyDown(item1, { key: "Home" });
    expect(document.activeElement).toBe(item1);
    fireEvent.keyDown(item1, { key: "End" });
    expect(document.activeElement).toBe(item3);

    // does nothing on left/right keys
    fireEvent.keyDown(item3, { key: "ArrowRight" });
    expect(document.activeElement).toBe(item3);
    fireEvent.keyDown(item3, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(item3);
  });

  it("respects the loop option", () => {
    const { getByTestId } = render(<TestComponent loop enabled />);

    const item1 = getByTestId("item1");
    const item3 = getByTestId("item3");

    item3.focus();
    fireEvent.keyDown(item3, { key: "ArrowRight" });
    expect(document.activeElement).toBe(item1);

    fireEvent.keyDown(item1, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(item3);
  });

  it("does nothing when disabled option is true", () => {
    const { getByTestId } = render(<TestComponent />);

    const item1 = getByTestId("item1");

    item1.focus();
    fireEvent.keyDown(item1, { key: "ArrowRight" });
    expect(document.activeElement).toBe(item1);
  });
});
