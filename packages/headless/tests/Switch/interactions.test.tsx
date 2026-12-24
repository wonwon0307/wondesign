import { fireEvent, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { TestComponent } from "./test-component";

describe("Switch - interactions", () => {
  const user = userEvent.setup();

  it("toggled checked state on click", () => {
    const { getByTestId } = render(<TestComponent />);

    const switchElement = getByTestId("switch");
    expect(switchElement.dataset.state).toBe("unchecked");

    fireEvent.click(switchElement);
    expect(switchElement.dataset.state).toBe("checked");

    fireEvent.click(switchElement);
    expect(switchElement.dataset.state).toBe("unchecked");
  });

  it("does not toggle state when disabled", () => {
    const { getByTestId } = render(<TestComponent isDisabled />);

    const switchElement = getByTestId("switch");
    expect(switchElement.dataset.state).toBe("unchecked");

    fireEvent.click(switchElement);
    expect(switchElement.dataset.state).toBe("unchecked");
  });

  it("does not toggle state when read-only", () => {
    const { getByTestId } = render(<TestComponent isReadOnly />);

    const switchElement = getByTestId("switch");
    expect(switchElement.dataset.state).toBe("unchecked");

    fireEvent.click(switchElement);
    expect(switchElement.dataset.state).toBe("unchecked");
  });

  it("toggles on space key press", async () => {
    const { getByTestId } = render(<TestComponent />);

    const switchElement = getByTestId("switch");
    expect(switchElement.dataset.state).toBe("unchecked");

    switchElement.focus();
    await user.keyboard(" ");
    expect(switchElement.dataset.state).toBe("checked");

    await user.keyboard(" ");
    expect(switchElement.dataset.state).toBe("unchecked");
  });

  it("does not toggle on enter key press", async () => {
    const { getByTestId } = render(<TestComponent />);

    const switchElement = getByTestId("switch");
    expect(switchElement.dataset.state).toBe("unchecked");

    switchElement.focus();
    await user.keyboard("{Enter}");
    expect(switchElement.dataset.state).toBe("unchecked");
  });

  it("does not toggle on space key press when disabled or read-only", async () => {
    const { getByTestId, rerender } = render(<TestComponent isDisabled />);

    const switchElement = getByTestId("switch");
    expect(switchElement.dataset.state).toBe("unchecked");

    switchElement.focus();
    await user.keyboard(" ");
    expect(switchElement.dataset.state).toBe("unchecked");

    rerender(<TestComponent isReadOnly />);
    expect(switchElement.dataset.state).toBe("unchecked");

    switchElement.focus();
    await user.keyboard(" ");
    expect(switchElement.dataset.state).toBe("unchecked");
  });
});
