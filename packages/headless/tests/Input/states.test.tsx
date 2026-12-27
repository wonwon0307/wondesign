import { render } from "@testing-library/react";

import { TestComponent, TestFieldComponent } from "./test-component";

describe("Input - states", () => {
  it("should correctly set the default attributes", () => {
    const { getByTestId } = render(<TestComponent />);

    const input = getByTestId("input");
    expect(input).toBeTruthy();
    expect(input.dataset.disabled).toBeUndefined();
    expect(input.getAttribute("disabled")).toBeNull();
    expect(input.dataset.readOnly).toBeUndefined();
    expect(input.getAttribute("readonly")).toBeNull();
    expect(input.dataset.required).toBeUndefined();
    expect(input.getAttribute("required")).toBeNull();
    expect(input.getAttribute("aria-invalid")).toBeNull();
    expect(input.dataset.invalid).toBeUndefined();
    expect(input.getAttribute("aria-describedby")).toBeNull();
  });

  it("should set the correct attributes when disabled", () => {
    const { getByTestId } = render(<TestComponent isDisabled />);

    const input = getByTestId("input");
    expect(input.getAttribute("disabled")).not.toBeNull();
    expect(input.dataset.disabled).toBeTruthy();
  });

  it("should set the correct attributes when readOnly", () => {
    const { getByTestId } = render(<TestComponent isReadOnly />);

    const input = getByTestId("input");
    expect(input.getAttribute("readOnly")).not.toBeNull();
    expect(input.dataset.readonly).toBeTruthy();
  });

  it("should set the correct attributes when required", () => {
    const { getByTestId } = render(<TestComponent isRequired />);

    const input = getByTestId("input");
    expect(input.getAttribute("required")).not.toBeNull();
    expect(input.dataset.required).toBeTruthy();
  });

  it("should set the correct attributes when invalid", () => {
    const { getByTestId } = render(<TestComponent isInvalid />);

    const input = getByTestId("input");
    expect(input.getAttribute("aria-invalid")).toBeTruthy();
    expect(input.dataset.invalid).toBeTruthy();
  });

  it("should set the correct aria-attributes when Input is inside a Field", () => {
    const { getByTestId, getByText } = render(<TestFieldComponent />);

    const field = getByTestId("input");
    const label = getByText("Label");
    const description = getByText("Description");
    const error = getByText("Error");

    expect(label.getAttribute("for")).toBe(field.id);
    expect(field.getAttribute("aria-describedby")).toContain(description.id);
    expect(field.getAttribute("aria-describedby")).toContain(error.id);
  });

  it("should carry the Field's states over to the Input", () => {
    const { getByTestId } = render(
      <TestFieldComponent isDisabled isReadOnly isRequired isInvalid />,
    );

    const input = getByTestId("input");
    expect(input.getAttribute("disabled")).not.toBeNull();
    expect(input.dataset.disabled).toBeTruthy();
    expect(input.getAttribute("readOnly")).not.toBeNull();
    expect(input.dataset.readonly).toBeTruthy();
    expect(input.getAttribute("required")).not.toBeNull();
    expect(input.dataset.required).toBeTruthy();
    expect(input.getAttribute("aria-invalid")).toBeTruthy();
    expect(input.dataset.invalid).toBeTruthy();
  });
});
