import { act, fireEvent, render } from "@testing-library/react";

import { Toaster } from "@/Toast/Toaster";
import { toast } from "@/Toast/api";
import { ToastRoot } from "@/Toast/Root";
import { ToastClose } from "@/Toast/Close";
import { ToastDescription } from "@/Toast/Description";
import { ToastMessage } from "@/Toast/Message";
import type { ToastItem } from "@/Toast/types";

describe("Toast", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it("should render with only the basic props", () => {
    const { getByText, queryByText } = render(<Toaster />);

    act(() => vi.advanceTimersToNextFrame());
    act(() => toast("Test Toast"));

    expect(getByText("Test Toast")).toBeTruthy();
    // default icon
    expect(getByText("bell-icon")).toBeTruthy();

    act(() => vi.advanceTimersByTime(5000));
    expect(queryByText("Test toast")).toBeNull();
  });

  it("should render with description and action", () => {
    const { getByText, queryByText } = render(<Toaster />);

    act(() => vi.advanceTimersToNextFrame());
    act(() =>
      toast("Test Toast 2", {
        description: "This is a test description",
        action: {
          label: "Undo",
        },
      }),
    );

    expect(getByText("Test Toast 2")).toBeTruthy();
    expect(getByText("This is a test description")).toBeTruthy();
    expect(getByText("Undo")).toBeTruthy();

    fireEvent.click(getByText("Undo"));
    expect(queryByText("Test Toast 2")).toBeNull();
  });

  it("should render all types of toasts correctly", () => {
    const { getByText, queryByText } = render(<Toaster />);

    act(() => vi.advanceTimersToNextFrame());
    act(() => {
      toast.info("Test info toast");
      toast.success("Test success toast");
      toast.warning("Test warning toast");
      toast.error("Test error toast");
    });

    expect(getByText("Test info toast")).toBeTruthy();
    expect(getByText("Test success toast")).toBeTruthy();
    expect(getByText("Test warning toast")).toBeTruthy();

    // max 3
    expect(queryByText("Test error toast")).toBeNull();

    act(() => vi.advanceTimersByTime(5000));
    expect(queryByText("Test info toast")).toBeNull();
    expect(queryByText("Test success toast")).toBeNull();
    expect(queryByText("Test warning toast")).toBeNull();

    // waiting toast shows up
    expect(getByText("Test error toast")).toBeTruthy();
  });

  it("renders custom toast correctly", () => {
    const customToast = ({ toast }: { toast: ToastItem }) => (
      <ToastRoot
        duration={toast.duration}
        isOpen={toast.isOpen}
        onOpenChange={toast.dismiss}
        reset
      >
        <ToastMessage asChild>
          <h4>{toast.message}</h4>
        </ToastMessage>
        <ToastDescription asChild>
          <span>{toast.description}</span>
        </ToastDescription>
        {toast.action && <ToastClose reset>{toast.action.label}</ToastClose>}
      </ToastRoot>
    );

    const { getByText, queryByText } = render(
      <Toaster ToastComponent={customToast} />,
    );

    act(() => vi.advanceTimersToNextFrame());
    act(() =>
      toast("Custom Toast", {
        description: "Custom description",
        action: {
          label: "Custom Action",
        },
      }),
    );

    expect(getByText("Custom Toast")).toBeTruthy();
    expect(getByText("Custom description")).toBeTruthy();
    expect(getByText("Custom Action")).toBeTruthy();

    fireEvent.click(getByText("Custom Action"));
    expect(queryByText("Custom Toast")).toBeNull();
  });
});
