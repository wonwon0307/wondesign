import { fireEvent, render } from "@testing-library/react";

import { TestComponent, TestFieldComponent } from "./test-component";

describe("Checkbox - aria attributes", () => {
  it("should render the checkbox with correct aria attributes", () => {
    const { getByTestId } = render(<TestComponent />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.getAttribute("role")).toBe("checkbox");
    expect(checkbox.getAttribute("aria-checked")).toBe("false");

    const indicator = getByTestId("indicator");
    expect(indicator.getAttribute("aria-hidden")).toBe("true");

    fireEvent.click(checkbox);
    expect(checkbox.getAttribute("aria-checked")).toBe("true");
  });

  it("should have the correct aria attributes when disabled", () => {
    const { getByTestId } = render(<TestComponent isDisabled />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.getAttribute("aria-disabled")).toBe("true");
  });

  it("should have the correct aria attributes when required", () => {
    const { getByTestId } = render(<TestComponent isRequired />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.getAttribute("aria-required")).toBe("true");
  });

  it("should have the correct aria attributes when invalid", () => {
    const { getByTestId } = render(<TestComponent isInvalid />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.getAttribute("aria-invalid")).toBe("true");
  });

  it("should have the correct aria attributes when readonly", () => {
    const { getByTestId } = render(<TestComponent isReadOnly />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.getAttribute("aria-readonly")).toBe("true");
  });

  it("sets correct aria attributes when Checkbox is inside a Field", () => {
    const { getByTestId, getByText } = render(<TestFieldComponent />);

    const checkbox = getByTestId("checkbox");
    const label = getByText("Checkbox Label");
    const description = getByText("Checkbox Description");
    const error = getByText("Checkbox Error");

    expect(label.getAttribute("for")).toBe(checkbox.id);
    expect(checkbox.getAttribute("aria-describedby")).toContain(description.id);
    expect(checkbox.getAttribute("aria-describedby")).toContain(error.id);
  });
});
