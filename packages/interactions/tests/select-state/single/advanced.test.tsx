import { fireEvent, render } from "@testing-library/react";

import { ComplexTestComponent } from "./test-component";

describe("useSingleSelect - advanced case (non-strings)", () => {
  it("should select values correctly for non-string items", () => {
    const { getByTestId } = render(
      <ComplexTestComponent
        defaultSelected={{ name: "a" }}
        toValue={(item) => item.name}
      />,
    );

    const selected = getByTestId("selected");
    const value = getByTestId("value");

    // initially, "a" should be selected
    expect(selected.textContent).toBe("a");
    expect(value.textContent).toBe("a");

    fireEvent.click(getByTestId("select-b"));
    expect(selected.textContent).toBe("b");
    expect(value.textContent).toBe("b");
  });

  it("should throw an error when toValue is not provided", () => {
    expect(() =>
      render(<ComplexTestComponent defaultSelected={{ name: "a" }} />),
    ).toThrow(
      "[WonDesign Interactions] Provide a toValue() function for non-string items.",
    );
  });
});
