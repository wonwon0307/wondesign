import { act, fireEvent, render } from "@testing-library/react";
import type { ToastComponentProps } from "@wondesign/feedback/toast";

import { Toaster } from "@/Toaster/Toaster";
import { toast } from "@/Toaster/api";

describe("Toaster", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it("should render with message in default toaster", () => {
    const { getByText, queryByText } = render(<Toaster />);

    act(() => vi.advanceTimersToNextFrame());
    act(() => toast("Test Toast"));

    expect(getByText("Test Toast")).toBeTruthy();
    // default icon
    expect(getByText("bell-icon")).toBeTruthy();

    act(() => vi.advanceTimersByTime(5000));
    expect(queryByText("Test toast")).toBeNull();
  });

  it("should render with custom options", () => {
    const { getByText, queryByText } = render(
      <Toaster defaultPosition="top-right" />,
    );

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

  it("should render correctly with a custom component", () => {
    const TestToast = ({ toast }: ToastComponentProps) => (
      <div>{toast.message}</div>
    );

    const { getByText } = render(<Toaster ToastComponent={TestToast} />);

    act(() => vi.advanceTimersToNextFrame());
    act(() => toast("Test custom toast"));

    expect(getByText("Test custom toast")).toBeTruthy();
  });

  it("should warn on console when multiple toasters are mounted in a non-production environment", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});

    render(<Toaster />);
    render(<Toaster />);

    expect(console.warn).toHaveBeenCalledWith(
      "[WonDesign UI] More than one Toaster mounted. This may lead to unexpected behavior.",
    );

    vi.restoreAllMocks();
  });

  it("should not warn even when multiple toasters are mounted in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.spyOn(console, "warn").mockImplementation(() => {});

    render(<Toaster />);
    render(<Toaster />);

    expect(console.warn).not.toHaveBeenCalled();

    vi.restoreAllMocks();
    vi.stubEnv("NODE_ENV", undefined);
  });
});
