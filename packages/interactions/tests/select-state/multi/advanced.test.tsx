import { fireEvent, render } from "@testing-library/react";

import { ComplexTestComponent } from "./test-component";

describe("useMultiSelect - advanced case (non-strings)", () => {
  it("should select values correctly for non-string types", () => {
    const { getByTestId } = render(
      <ComplexTestComponent toValue={(obj) => obj.name} />,
    );

    fireEvent.click(getByTestId("select-a"));
    expect(getByTestId("selected").textContent).toBe("a");
    expect(getByTestId("value").textContent).toBe("a");

    fireEvent.click(getByTestId("select-b"));
    expect(getByTestId("selected").textContent).toBe("a, b");
    expect(getByTestId("value").textContent).toBe("a, b");

    fireEvent.click(getByTestId("select-a"));
    expect(getByTestId("selected").textContent).toBe("b");
    expect(getByTestId("value").textContent).toBe("b");

    fireEvent.click(getByTestId("select-both"));
    expect(getByTestId("selected").textContent).toBe("b, a");
    expect(getByTestId("value").textContent).toBe("b, a");

    fireEvent.click(getByTestId("clear"));
    expect(getByTestId("selected").textContent).toBe("none");
    expect(getByTestId("value").textContent).toBe("none");
  });

  it("should throw an error when toValue is not provided", () => {
    expect(() => {
      render(<ComplexTestComponent defaultSelected={[{ name: "a" }]} />);
    }).toThrow(
      "[WonDesign Interactions] Provide a toValue() function for non-string items.",
    );
  });
});
