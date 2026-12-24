import { fireEvent, render } from "@testing-library/react";

import { TestComponent, TestFieldComponent } from "./test-component";

describe("Switch - aria attributes", () => {
  it("should render the switch with correct aria attributes", () => {
    const { getByTestId } = render(<TestComponent />);

    const switchElement = getByTestId("switch");
    expect(switchElement.getAttribute("role")).toBe("switch");
    expect(switchElement.getAttribute("aria-checked")).toBe("false");

    const thumb = getByTestId("thumb");
    expect(thumb.getAttribute("aria-hidden")).toBe("true");

    fireEvent.click(switchElement);
    expect(switchElement.getAttribute("aria-checked")).toBe("true");
  });

  it("should have the correct aria attributes when disabled", () => {
    const { getByTestId } = render(<TestComponent isDisabled />);

    const switchElement = getByTestId("switch");
    expect(switchElement.getAttribute("aria-disabled")).toBe("true");
  });

  it("should have the correct aria attributes when readonly", () => {
    const { getByTestId } = render(<TestComponent isReadOnly />);

    const switchElement = getByTestId("switch");
    expect(switchElement.getAttribute("aria-readonly")).toBe("true");
  });

  it("sets correct aria attributes when Switch is inside a Field", () => {
    const { getByTestId, getByText } = render(<TestFieldComponent />);

    const switchElement = getByTestId("switch");
    const label = getByText("Switch Label");
    const description = getByText("Switch Description");
    const error = getByText("Switch Error");

    expect(label.getAttribute("for")).toBe(switchElement.id);
    expect(switchElement.getAttribute("aria-describedby")).toContain(
      description.id,
    );
    expect(switchElement.getAttribute("aria-describedby")).toContain(error.id);
  });
});
