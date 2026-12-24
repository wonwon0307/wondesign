import { fireEvent, render } from "@testing-library/react";

import { CheckboxRoot } from "@/Checkbox/Root";
import { CheckboxIndicator } from "@/Checkbox/Indicator";
import { TestComponent } from "./test-component";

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
});
