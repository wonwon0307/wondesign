import { act, fireEvent, render } from "@testing-library/react";

import { ToastArea } from "@/Toast/Area";
import { ToastRoot } from "@/Toast/Root";
import { ToastMessage } from "@/Toast/Message";
import { ToastDescription } from "@/Toast/Description";
import { ToastClose } from "@/Toast/Close";
import { TestComponent } from "./test-component";

describe("Toast - properties", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("handles the default props correctly", () => {
    const { getByTestId, queryByTestId } = render(<TestComponent />);

    act(() => vi.advanceTimersToNextFrame());

    // defaultOpen의 기본값이 false이기 때문에 toast는 document에 없다
    expect(queryByTestId("toast")).toBeNull();

    // disablePortal도 false이기 때문에, toast-area는 document의 직접 자식이다
    expect(getByTestId("toast-area").parentElement).toBe(document.body);
  });

  it("respects the defaultOpen prop", () => {
    const { getByTestId } = render(<TestComponent defaultOpen />);

    act(() => vi.advanceTimersToNextFrame());

    expect(getByTestId("toast")).toBeTruthy();
  });

  it("respects the disablePortal prop", () => {
    const { getByTestId } = render(
      <div>
        <TestComponent disablePortal />
      </div>,
    );

    act(() => vi.advanceTimersToNextFrame());

    expect(getByTestId("toast-area").parentElement).not.toBe(document.body);
  });

  it("respects the keepMounted prop", () => {
    const { getByTestId } = render(
      <TestComponent isOpen={false} keepMounted />,
    );

    act(() => vi.advanceTimersToNextFrame());

    const toast = getByTestId("toast");
    expect(toast).toBeTruthy();
    expect(toast.dataset.state).toBe("closed");
  });

  it("supports controlled mode", () => {
    const controlledOpen = vi.fn();

    const { getByTestId } = render(
      <TestComponent isOpen onOpenChange={controlledOpen} />,
    );

    act(() => vi.advanceTimersToNextFrame());

    fireEvent.click(getByTestId("toast-close"));
    expect(controlledOpen).toHaveBeenCalled();
  });

  it("supports the asChild prop", () => {
    const { getByTestId } = render(
      <ToastArea asChild data-testid="toast-area">
        <span>
          <ToastRoot defaultOpen asChild data-testid="toast">
            <section>
              <ToastMessage asChild data-testid="toast-message">
                <h5>This is a test message</h5>
              </ToastMessage>
              <ToastDescription asChild data-testid="toast-description">
                <span>This is a test description</span>
              </ToastDescription>
              <ToastClose asChild data-testid="toast-close">
                <a>Close</a>
              </ToastClose>
            </section>
          </ToastRoot>
        </span>
      </ToastArea>,
    );

    act(() => vi.advanceTimersToNextFrame());

    const toastArea = getByTestId("toast-area");
    expect(toastArea).toBeTruthy();
    expect(toastArea.tagName).toBe("SPAN");

    const toast = getByTestId("toast");
    expect(toast).toBeTruthy();
    expect(toast.tagName).toBe("SECTION");

    const toastMessage = getByTestId("toast-message");
    expect(toastMessage).toBeTruthy();
    expect(toastMessage.tagName).toBe("H5");

    const toastDescription = getByTestId("toast-description");
    expect(toastDescription).toBeTruthy();
    expect(toastDescription.tagName).toBe("SPAN");

    const toastClose = getByTestId("toast-close");
    expect(toastClose).toBeTruthy();
    expect(toastClose.tagName).toBe("A");
  });
});
