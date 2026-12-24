import { fireEvent, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { TestComponent, TestFieldComponent } from "./test-component";

describe("Checkbox - interactions", () => {
  const user = userEvent.setup();

  it("toggles checked state on click", () => {
    const { getByTestId } = render(<TestComponent />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.dataset.state).toBe("unchecked");

    fireEvent.click(checkbox);
    expect(checkbox.dataset.state).toBe("checked");

    fireEvent.click(checkbox);
    expect(checkbox.dataset.state).toBe("unchecked");
  });

  it("toggles to checked when clicked while indeterminate", () => {
    const onChange = vi.fn();

    const { getByTestId, rerender } = render(
      <TestComponent isChecked indeterminate onCheckedChange={onChange} />,
    );

    const checkbox = getByTestId("checkbox");
    expect(checkbox.dataset.state).toBe("indeterminate");

    fireEvent.click(checkbox);
    expect(onChange).toHaveBeenCalledWith(true);

    rerender(
      <TestComponent isChecked={false} indeterminate onChange={onChange} />,
    );

    expect(checkbox.dataset.state).toBe("indeterminate");

    fireEvent.click(checkbox);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("does not toggle state when disabled", () => {
    const { getByTestId } = render(<TestComponent isDisabled />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.dataset.state).toBe("unchecked");

    fireEvent.click(checkbox);
    expect(checkbox.dataset.state).toBe("unchecked");
  });

  it("does not toggle state when read-only", () => {
    const { getByTestId } = render(<TestComponent isReadOnly />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.dataset.state).toBe("unchecked");

    fireEvent.click(checkbox);
    expect(checkbox.dataset.state).toBe("unchecked");
  });

  it("toggles on space key press", async () => {
    const { getByTestId } = render(<TestComponent />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.dataset.state).toBe("unchecked");

    checkbox.focus();
    await user.keyboard(" ");
    expect(checkbox.dataset.state).toBe("checked");

    await user.keyboard(" ");
    expect(checkbox.dataset.state).toBe("unchecked");
  });

  it("does not toggle on enter key press", async () => {
    const { getByTestId } = render(<TestComponent />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.dataset.state).toBe("unchecked");

    checkbox.focus();
    await user.keyboard("{Enter}");
    expect(checkbox.dataset.state).toBe("unchecked");
  });

  it("does not toggle on space key press when disabled or read-only", async () => {
    const { getByTestId, rerender } = render(<TestComponent isDisabled />);

    const checkbox = getByTestId("checkbox");
    expect(checkbox.dataset.state).toBe("unchecked");

    checkbox.focus();
    await user.keyboard(" ");
    expect(checkbox.dataset.state).toBe("unchecked");

    rerender(<TestComponent isReadOnly />);
    expect(checkbox.dataset.state).toBe("unchecked");

    checkbox.focus();
    await user.keyboard(" ");
    expect(checkbox.dataset.state).toBe("unchecked");
  });

  it("moves focus to the checkbox when value is invalid", () => {
    const { getByTestId } = render(
      <form>
        <TestFieldComponent name="checkbox" isRequired />
        <button type="submit" data-testid="submit">
          Submit
        </button>
      </form>,
    );

    const checkbox = getByTestId("checkbox");

    fireEvent.click(getByTestId("submit"));
    expect(document.activeElement).toBe(checkbox);
  });
});
