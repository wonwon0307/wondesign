import { fireEvent, render } from "@testing-library/react";

import { TestComponent } from "./test-component";

describe("useLongPress", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should call the callback when long touch is detected", () => {
    const callback = vi.fn();
    const { getByTestId } = render(<TestComponent onLongPress={callback} />);

    const element = getByTestId("test-component");

    // Simulate long touch on the ref element
    fireEvent.touchStart(element);
    vi.advanceTimersByTime(1000);
    fireEvent.touchEnd(element);
    expect(callback).toHaveBeenCalledTimes(1);

    // movement within the move tolerance should trigger long press
    fireEvent.touchStart(element, {
      touches: [{ clientX: 0, clientY: 0 }],
    });
    fireEvent.touchMove(element, {
      touches: [{ clientX: 6, clientY: 6 }],
    });
    vi.advanceTimersByTime(1000);
    expect(callback).toHaveBeenCalledTimes(2);
  });

  it("should not call the callback when disabled", () => {
    const callback = vi.fn();
    const { getByTestId } = render(
      <TestComponent disabled onLongPress={callback} />,
    );

    const element = getByTestId("test-component");

    // Simulate long touch on the ref element
    fireEvent.touchStart(element);
    vi.advanceTimersByTime(1000);
    fireEvent.touchEnd(element);
    expect(callback).not.toHaveBeenCalled();
  });

  it("should respect a custom move tolerance", () => {
    const callback = vi.fn();
    const { getByTestId } = render(
      <TestComponent moveTolerance={30} onLongPress={callback} />,
    );
    const element = getByTestId("test-component");

    fireEvent.touchStart(element, {
      touches: [{ clientX: 0, clientY: 0 }],
    });
    fireEvent.touchMove(element, {
      touches: [{ clientX: 20, clientY: 0 }],
    });
    vi.advanceTimersByTime(1000);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("should respect a custom threshold", () => {
    const callback = vi.fn();
    const { getByTestId } = render(
      <TestComponent threshold={200} onLongPress={callback} />,
    );
    const element = getByTestId("test-component");

    fireEvent.touchStart(element);
    vi.advanceTimersByTime(199);
    expect(callback).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);
  });
});
