import { act, fireEvent, render } from "@testing-library/react";
import { ToastArea } from "@wondesign/headless/Toast";

import { ToastRoot } from "@/Toast/Root";
import { ToastClose } from "@/Toast/Close";
import { ToastDescription } from "@/Toast/Description";
import { ToastMessage } from "@/Toast/Message";

describe("Toast", () => {
  it("renders custom toast correctly", () => {
    vi.useFakeTimers();

    const onOpenChange = vi.fn();
    const TestComponent = () => {
      return (
        <ToastArea>
          <ToastRoot duration={1000} isOpen onOpenChange={onOpenChange} reset>
            <ToastMessage asChild>
              <h4>Custom Toast</h4>
            </ToastMessage>
            <ToastDescription asChild>
              <span>Custom description</span>
            </ToastDescription>
            <ToastClose asChild>
              <button>Close Toast</button>
            </ToastClose>
          </ToastRoot>
        </ToastArea>
      );
    };

    const { getByText } = render(<TestComponent />);

    act(() => vi.advanceTimersToNextFrame());

    expect(getByText("Custom Toast")).toBeTruthy();
    expect(getByText("Custom description")).toBeTruthy();
    expect(getByText("Close Toast")).toBeTruthy();

    fireEvent.click(getByText("Close Toast"));
    expect(onOpenChange).toHaveBeenCalled();

    vi.useRealTimers();
  });
});
