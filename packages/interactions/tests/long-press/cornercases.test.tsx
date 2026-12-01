import { fireEvent, render } from "@testing-library/react";

import { TestComponent } from "./test-component";

describe("useLongPress - corner cases", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should not call the callback when touch is shorter than threshold", () => {
    const callback = vi.fn();
    const { getByTestId } = render(<TestComponent onLongPress={callback} />);

    const element = getByTestId("test-component");

    // Simulate short touch on the ref element
    fireEvent.touchStart(element);
    vi.advanceTimersByTime(500);
    fireEvent.touchEnd(element);
    expect(callback).not.toHaveBeenCalled();
  });

  it("should not call the callback if the touch moves or cancels before the threshold", () => {
    const callback = vi.fn();
    const { getByTestId } = render(<TestComponent onLongPress={callback} />);

    const element = getByTestId("test-component");

    // Simulate touch start on the ref element
    fireEvent.touchStart(element, {
      touches: [{ clientX: 0, clientY: 0 }],
    });
    vi.advanceTimersByTime(500); // Halfway to the threshold

    // Simulate touch move past the move tolerance before reaching the threshold
    fireEvent.touchMove(element, {
      touches: [{ clientX: 20, clientY: 0 }],
    });

    // Moving back after the press is cancelled shouldn't restart it
    fireEvent.touchMove(element, {
      touches: [{ clientX: 0, clientY: 0 }],
    });
    vi.advanceTimersByTime(600); // Move past the threshold
    fireEvent.touchEnd(element);
    expect(callback).not.toHaveBeenCalled();

    // Simulate touch start again
    fireEvent.touchStart(element);
    vi.advanceTimersByTime(500); // Halfway to the threshold

    // Simulate touch cancel before reaching the threshold
    fireEvent.touchCancel(element);
    vi.advanceTimersByTime(600); // Move past the threshold
    fireEvent.touchEnd(element);
    expect(callback).not.toHaveBeenCalled();
  });

  it("should not call the callback when touched with more than one finger", () => {
    const callback = vi.fn();
    const { getByTestId } = render(<TestComponent onLongPress={callback} />);
    const element = getByTestId("test-component");

    fireEvent.touchStart(element, {
      touches: [
        { clientX: 0, clientY: 0 },
        { clientX: 50, clientY: 50 },
      ],
    });
    vi.advanceTimersByTime(1000);
    expect(callback).not.toHaveBeenCalled();
  });

  it("should cancel the press when a second finger joins", () => {
    const callback = vi.fn();
    const { getByTestId } = render(<TestComponent onLongPress={callback} />);
    const element = getByTestId("test-component");

    // first finger
    fireEvent.touchStart(element, {
      touches: [{ clientX: 0, clientY: 0 }],
    });
    vi.advanceTimersByTime(500);

    // second finger, then both lift
    fireEvent.touchStart(element, {
      touches: [
        { clientX: 0, clientY: 0 },
        { clientX: 50, clientY: 50 },
      ],
    });
    fireEvent.touchEnd(element);
    vi.advanceTimersByTime(1000);
    expect(callback).not.toHaveBeenCalled();
  });
});
