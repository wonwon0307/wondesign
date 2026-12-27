import { fireEvent, render } from "@testing-library/react";

import { Toggle } from "@/Toggle/Toggle";

describe("Toggle - states", () => {
  it("should correctly set the attributes", () => {
    const { getByText } = render(<Toggle>Toggle me</Toggle>);

    const toggle = getByText("Toggle me");
    expect(toggle).toBeTruthy();
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    expect(toggle.dataset.state).toBe("off");

    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
    expect(toggle.dataset.state).toBe("on");
  });

  it("should support controlled mode", () => {
    const onPressedChange = vi.fn();

    const { getByText } = render(
      <Toggle isPressed onPressedChange={onPressedChange}>
        Toggle me
      </Toggle>,
    );

    const toggle = getByText("Toggle me");
    expect(toggle).toBeTruthy();
    expect(toggle.dataset.state).toBe("on");

    fireEvent.click(toggle);
    expect(onPressedChange).toHaveBeenCalledWith(false);
  });

  it("should respect the `defaultPressed` prop", () => {
    const { getByText } = render(<Toggle defaultPressed>Toggle me</Toggle>);

    const toggle = getByText("Toggle me");
    expect(toggle).toBeTruthy();
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
    expect(toggle.dataset.state).toBe("on");
  });

  it("should not toggle when disabled", () => {
    const { getByText } = render(<Toggle isDisabled>Toggle me</Toggle>);

    const toggle = getByText("Toggle me");
    expect(toggle).toBeTruthy();
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    expect(toggle.dataset.state).toBe("off");

    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    expect(toggle.dataset.state).toBe("off");
  });

  it("should not toggle when default is prevented", () => {
    const onClick = vi.fn().mockImplementation((event) => {
      event.preventDefault();
    });

    const { getByText } = render(<Toggle onClick={onClick}>Toggle me</Toggle>);

    const toggle = getByText("Toggle me");
    expect(toggle).toBeTruthy();
    expect(toggle.dataset.state).toBe("off");

    fireEvent.click(toggle);
    expect(toggle.dataset.state).toBe("off");
    expect(onClick).toHaveBeenCalled();
  });
});
