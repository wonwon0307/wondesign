import { fireEvent, render } from "@testing-library/react";

import { CheckboxRoot } from "@/Checkbox/Root";
import { CheckboxIndicator } from "@/Checkbox/Indicator";
import { TestComponent, TestFieldComponent } from "./test-component";

describe("Checkbox - properties", () => {
  it("respects the indeterminate prop", () => {
    const { getByTestId } = render(<TestComponent indeterminate />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.dataset.state).toBe("indeterminate");
  });

  it("respects the `defaultChecked` prop", () => {
    const { getByTestId } = render(<TestComponent defaultChecked />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.dataset.state).toBe("checked");

    fireEvent.click(checkbox);
    expect(checkbox.dataset.state).toBe("unchecked");
  });

  it("supports controlled mode", () => {
    const onCheckedChange = vi.fn();

    const { getByTestId, rerender } = render(
      <TestComponent isChecked onCheckedChange={onCheckedChange} />,
    );

    const checkbox = getByTestId("checkbox");
    expect(checkbox.dataset.state).toBe("checked");

    fireEvent.click(checkbox);
    expect(onCheckedChange).toHaveBeenCalledWith(false);

    // indeterminate overrides controlled state
    rerender(
      <TestComponent
        isChecked
        indeterminate
        onCheckedChange={onCheckedChange}
      />,
    );
    expect(checkbox.dataset.state).toBe("indeterminate");
  });

  it("supports the `asChild` prop", () => {
    const { getByTestId } = render(
      <CheckboxRoot asChild>
        <button data-testid="checkbox">
          <CheckboxIndicator asChild>
            <span>Checked</span>
          </CheckboxIndicator>
        </button>
      </CheckboxRoot>,
    );

    const checkbox = getByTestId("checkbox");
    expect(checkbox.dataset.state).toBe("unchecked");

    fireEvent.click(checkbox);
    expect(checkbox.dataset.state).toBe("checked");
  });

  it("renders a hidden input when name is provided", () => {
    const { getByTestId } = render(
      <div data-testid="container">
        <TestComponent name="checkbox" />
      </div>,
    );

    const hiddenInput = getByTestId("container").querySelector("input");
    expect(hiddenInput).toBeTruthy();
    expect(hiddenInput?.getAttribute("name")).toBe("checkbox");
  });

  it("carries properties from Field to the Checkbox", () => {
    const { getByTestId } = render(
      <TestFieldComponent isDisabled isInvalid isReadOnly isRequired />,
    );

    const checkbox = getByTestId("checkbox");

    // all 4 state properties carry over
    expect(checkbox.dataset.disabled).toBe("true");
    expect(checkbox.getAttribute("aria-disabled")).toBe("true");

    expect(checkbox.dataset.readonly).toBe("true");
    expect(checkbox.getAttribute("aria-readonly")).toBe("true");

    expect(checkbox.dataset.invalid).toBe("true");
    expect(checkbox.getAttribute("aria-invalid")).toBe("true");
    expect(checkbox.dataset.required).toBe("true");
    expect(checkbox.getAttribute("aria-required")).toBe("true");
  });
});
