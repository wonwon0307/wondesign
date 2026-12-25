import { fireEvent, render } from "@testing-library/react";

import { SwitchRoot } from "@/Switch/Root";
import { SwitchThumb } from "@/Switch/Thumb";
import { TestComponent, TestFieldComponent } from "./test-component";

describe("Switch - properties", () => {
  it("respects the `defaultChecked` prop", () => {
    const { getByTestId } = render(<TestComponent defaultChecked />);

    const switchElement = getByTestId("switch");
    expect(switchElement.dataset.state).toBe("checked");

    fireEvent.click(switchElement);
    expect(switchElement.dataset.state).toBe("unchecked");
  });

  it("supports controlled mode", () => {
    const onCheckedChange = vi.fn();

    const { getByTestId, rerender } = render(
      <TestComponent isChecked onCheckedChange={onCheckedChange} />,
    );

    const switchElement = getByTestId("switch");
    expect(switchElement.dataset.state).toBe("checked");

    fireEvent.click(switchElement);
    expect(onCheckedChange).toHaveBeenCalledWith(false);

    rerender(
      <TestComponent isChecked={false} onCheckedChange={onCheckedChange} />,
    );

    expect(switchElement.dataset.state).toBe("unchecked");

    fireEvent.click(switchElement);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("supports the `asChild` prop", () => {
    const { getByTestId } = render(
      <SwitchRoot asChild>
        <button data-testid="switch">
          Toggle
          <SwitchThumb asChild>
            <span data-testid="thumb">Thumb</span>
          </SwitchThumb>
        </button>
      </SwitchRoot>,
    );

    const switchElement = getByTestId("switch");
    expect(switchElement.dataset.state).toBe("unchecked");

    fireEvent.click(switchElement);
    expect(switchElement.dataset.state).toBe("checked");
  });

  it("renders a hidden input when name is provided", () => {
    const { getByTestId } = render(
      <div data-testid="container">
        <TestComponent name="switch" />
      </div>,
    );

    const hiddenInput = getByTestId("container").querySelector("input");
    expect(hiddenInput).toBeTruthy();
    expect(hiddenInput?.getAttribute("name")).toBe("switch");
  });

  it("carries properties from Field to the Switch", () => {
    const { getByTestId } = render(
      <TestFieldComponent isDisabled isInvalid isReadOnly isRequired />,
    );

    const switchElement = getByTestId("switch");
    // disabled and readonly carries over
    expect(switchElement.dataset.disabled).toBe("true");
    expect(switchElement.getAttribute("aria-disabled")).toBe("true");

    expect(switchElement.dataset.readonly).toBe("true");
    expect(switchElement.getAttribute("aria-readonly")).toBe("true");

    // invalid and required do not carry over, because they are not relevant to the switch's visual state.
    expect(switchElement.dataset.invalid).toBeUndefined();
    expect(switchElement.getAttribute("aria-invalid")).toBeNull();
    expect(switchElement.dataset.required).toBeUndefined();
    expect(switchElement.getAttribute("aria-required")).toBeNull();
  });
});
