import { fireEvent, render } from "@testing-library/react";

import { TestComponent } from "./test-component";

describe("useSingleSelect - simple case (strings)", () => {
  it("should select values correctly", () => {
    const { getByTestId } = render(<TestComponent allowDeselect />);

    const selected = getByTestId("selected");
    const value = getByTestId("value");

    // initially, nothing should be selected
    expect(selected.textContent).toBe("null");
    expect(value.textContent).toBe("null");

    // select "a"
    fireEvent.click(getByTestId("select-a"));
    expect(selected.textContent).toBe("a");
    expect(value.textContent).toBe("a");

    // select "b"
    fireEvent.click(getByTestId("select-b"));
    expect(selected.textContent).toBe("b");
    expect(value.textContent).toBe("b");

    // select none
    fireEvent.click(getByTestId("select-none"));
    expect(selected.textContent).toBe("null");
    expect(value.textContent).toBe("null");
  });

  it("supports controlled mode", () => {
    const onSelectedChange = vi.fn();

    const { getByTestId } = render(
      <TestComponent selected="a" onSelectedChange={onSelectedChange} />,
    );

    const selected = getByTestId("selected");
    const value = getByTestId("value");

    // initially, "a" should be selected
    expect(selected.textContent).toBe("a");
    expect(value.textContent).toBe("a");

    // select "b"
    fireEvent.click(getByTestId("select-b"));
    expect(onSelectedChange).toHaveBeenCalledWith("b");
  });

  it("respects the `defaultSelected` option", () => {
    const { getByTestId } = render(<TestComponent defaultSelected="a" />);

    const selected = getByTestId("selected");
    const value = getByTestId("value");

    // initially, "a" should be selected
    expect(selected.textContent).toBe("a");
    expect(value.textContent).toBe("a");
  });

  it("respects the `allowDeselect` option", () => {
    const { getByTestId, rerender } = render(
      <TestComponent defaultSelected="a" />,
    );

    const selected = getByTestId("selected");
    const value = getByTestId("value");

    // initially, "a" should be selected
    expect(selected.textContent).toBe("a");
    expect(value.textContent).toBe("a");

    // should not deselect without allowDeselect
    fireEvent.click(getByTestId("select-a"));
    expect(selected.textContent).toBe("a");
    expect(value.textContent).toBe("a");

    rerender(<TestComponent defaultSelected="a" allowDeselect />);

    expect(selected.textContent).toBe("a");
    expect(value.textContent).toBe("a");

    // clicking on the same value again should deselect
    fireEvent.click(getByTestId("select-a"));
    expect(selected.textContent).toBe("null");
    expect(value.textContent).toBe("null");
  });

  it("clears the selection correctly", () => {
    const { getByTestId, rerender } = render(
      <TestComponent defaultSelected="a" />,
    );

    const selected = getByTestId("selected");
    const value = getByTestId("value");

    // initially, "a" should be selected
    expect(selected.textContent).toBe("a");
    expect(value.textContent).toBe("a");

    // clear should not work when allowDeselect is not enabled
    fireEvent.click(getByTestId("clear"));
    expect(selected.textContent).toBe("a");
    expect(value.textContent).toBe("a");

    rerender(<TestComponent defaultSelected="a" allowDeselect />);

    // clear should work when allowDeselect is enabled
    fireEvent.click(getByTestId("clear"));
    expect(selected.textContent).toBe("null");
    expect(value.textContent).toBe("null");
  });
});
