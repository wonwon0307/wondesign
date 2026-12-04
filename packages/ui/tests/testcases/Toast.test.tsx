import { act, render } from "@testing-library/react";
import { ToastArea } from "@wondesign/headless/Toast";
import type { ToastItem } from "@wondesign/toast";

import { Toast } from "@/Toast/Toast";

describe("Toast", () => {
  const toast: ToastItem = {
    id: 1,
    isOpen: true,
    type: "default",
    message: "Test toast",
    position: "top-center",
    duration: 5000,
    dismiss: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it("should render with only the basic props", () => {
    const { getByText } = render(
      <ToastArea>
        <Toast toast={toast} />
      </ToastArea>,
    );

    act(() => vi.advanceTimersToNextFrame());

    expect(getByText("Test toast")).toBeTruthy();
    // default icon
    expect(getByText("bell-icon")).toBeTruthy();

    act(() => vi.advanceTimersByTime(5000));
    expect(toast.dismiss).toHaveBeenCalledTimes(1);
  });

  it("should remove the toast once it has closed", () => {
    const { rerender } = render(
      <ToastArea>
        <Toast toast={toast} />
      </ToastArea>,
    );

    act(() => vi.advanceTimersToNextFrame());
    expect(toast.remove).not.toHaveBeenCalled();

    rerender(
      <ToastArea>
        <Toast toast={{ ...toast, isOpen: false }} />
      </ToastArea>,
    );
    expect(toast.remove).toHaveBeenCalledTimes(1);
  });

  it("should render with icon, description and action", () => {
    const withOptions: ToastItem = {
      ...toast,
      message: "Test toast with icon, description and action",
      description: "This is a test description",
      icon: <span>info-icon</span>,
      action: <button>Undo</button>,
    };

    const { getByText } = render(
      <ToastArea>
        <Toast toast={withOptions} />
      </ToastArea>,
    );

    act(() => vi.advanceTimersToNextFrame());

    expect(
      getByText("Test toast with icon, description and action"),
    ).toBeTruthy();
    expect(getByText("This is a test description")).toBeTruthy();
    expect(getByText("info-icon")).toBeTruthy();
    expect(getByText("Undo")).toBeTruthy();

    act(() => vi.advanceTimersByTime(5000));
    expect(withOptions.dismiss).toHaveBeenCalledTimes(1);
  });

  it("should render all types of toasts correctly", () => {
    const types: ToastItem["type"][] = [
      "default",
      "info",
      "success",
      "warning",
      "error",
    ];
    const toasts = types.map((type, index) => ({
      ...toast,
      id: index + 1,
      type,
      message: `Test ${type} toast`,
    }));

    const { getByText } = render(
      <ToastArea>
        {toasts.map((t) => (
          <Toast key={t.id} toast={t} />
        ))}
      </ToastArea>,
    );

    act(() => vi.advanceTimersToNextFrame());

    types.forEach((type) => {
      expect(getByText(`Test ${type} toast`)).toBeTruthy();
    });
  });
});
