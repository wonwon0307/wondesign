import { fireEvent, render } from "@testing-library/react";

import { TestComponent } from "./test-component";

describe("useMultiSelect - simple case (strings)", () => {
  it("should select one value at a time correctly", () => {
    const { getByTestId } = render(<TestComponent />);

    const selected = getByTestId("selected");
    const value = getByTestId("value");

    // initially, nothing is selected
    expect(selected.textContent).toBe("none");
    expect(value.textContent).toBe("none");

    // select a single value
    fireEvent.click(getByTestId("select-a"));
    expect(selected.textContent).toBe("a");
    expect(value.textContent).toBe("a");

    // select another single value, adding to the existing selection
    fireEvent.click(getByTestId("select-b"));
    expect(selected.textContent).toBe("a, b");
    expect(value.textContent).toBe("a, b");

    // select the same value again, which should deselect it
    fireEvent.click(getByTestId("select-a"));
    expect(selected.textContent).toBe("b");
    expect(value.textContent).toBe("b");

    fireEvent.click(getByTestId("select-b"));
    expect(selected.textContent).toBe("none");
    expect(value.textContent).toBe("none");
  });

  it("should select many on selectMany() calls", () => {
    const { getByTestId } = render(<TestComponent />);

    const selected = getByTestId("selected");
    const value = getByTestId("value");

    // initially, nothing is selected
    expect(selected.textContent).toBe("none");
    expect(value.textContent).toBe("none");

    // select both values
    fireEvent.click(getByTestId("select-both"));
    expect(selected.textContent).toBe("a, b");
    expect(value.textContent).toBe("a, b");

    // selectMany() with an empty array should do nothing
    fireEvent.click(getByTestId("select-none"));
    expect(selected.textContent).toBe("a, b");
    expect(value.textContent).toBe("a, b");

    // selectMany() when all in the passed array are selected
    // should deselect both
    fireEvent.click(getByTestId("select-both"));
    expect(selected.textContent).toBe("none");
    expect(value.textContent).toBe("none");

    // selectMany() when not all are selected
    // should select all in the passed array
    fireEvent.click(getByTestId("select-a"));
    expect(selected.textContent).toBe("a");
    expect(value.textContent).toBe("a");

    fireEvent.click(getByTestId("select-both"));
    expect(selected.textContent).toBe("a, b");
    expect(value.textContent).toBe("a, b");
  });

  it("should handle clear() calls correctly", () => {
    const { getByTestId } = render(<TestComponent />);

    const selected = getByTestId("selected");
    const value = getByTestId("value");

    // initially, nothing is selected
    expect(selected.textContent).toBe("none");
    expect(value.textContent).toBe("none");

    // select both values
    fireEvent.click(getByTestId("select-both"));
    expect(selected.textContent).toBe("a, b");
    expect(value.textContent).toBe("a, b");

    // clear the selection
    fireEvent.click(getByTestId("clear"));
    expect(selected.textContent).toBe("none");
    expect(value.textContent).toBe("none");

    // clear() when already cleared should do nothing
    fireEvent.click(getByTestId("clear"));
    expect(selected.textContent).toBe("none");
    expect(value.textContent).toBe("none");
  });

  it("supports controlled mode", () => {
    const onSelectedChange = vi.fn();

    const { getByTestId } = render(
      <TestComponent selected={[]} onSelectedChange={onSelectedChange} />,
    );

    const selected = getByTestId("selected");
    const value = getByTestId("value");

    // initially, nothing is selected
    expect(selected.textContent).toBe("none");
    expect(value.textContent).toBe("none");

    // select both values
    fireEvent.click(getByTestId("select-both"));
    expect(onSelectedChange).toHaveBeenCalledWith(["a", "b"]);
  });

  it("supports the `defaultSelected` option", () => {
    const { getByTestId } = render(<TestComponent defaultSelected={["a"]} />);

    const selected = getByTestId("selected");
    const value = getByTestId("value");

    // initially, "a" is selected
    expect(selected.textContent).toBe("a");
    expect(value.textContent).toBe("a");
  });
});
