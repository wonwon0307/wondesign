import { act, render } from "@testing-library/react";

import { createToastApi } from "@/toast/api";
import { clearToasts } from "@/toast/store";
import { TestComponent } from "./test-component";

describe("Toast - corner cases", () => {
  const toast = createToastApi();

  beforeEach(() => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it("silently handles incorrectly set maxPerPosition", () => {
    vi.stubEnv("NODE_ENV", "production");

    const { queryByText } = render(<TestComponent maxPerPosition={-1} />);

    act(() => {
      toast("Test message");
    });

    expect(queryByText("Test message")).toBeNull();
    expect(console.warn).not.toHaveBeenCalled();

    act(() => {
      clearToasts();
    });
  });

  it("warns in console when maxPerPosition is set incorrectly in non-production environment", () => {
    vi.stubEnv("NODE_ENV", "development");

    const { queryByText } = render(<TestComponent maxPerPosition={-1} />);

    act(() => {
      toast("Test message");
    });

    expect(queryByText("Test message")).toBeNull();
    expect(console.warn).toHaveBeenCalledWith(
      "[WonDesign Feedback] maxPerPosition must be greater than 0. No toasts will be shown.",
    );

    act(() => {
      clearToasts();
    });
  });

  it("warns on console when a toast with invalid duration is called", () => {
    vi.stubEnv("NODE_ENV", "development");

    act(() => {
      toast("Test message", { duration: -1 });
    });

    expect(console.warn).toHaveBeenCalledWith(
      "[WonDesign Feedback] The duration for a Toast must be 0 (infinite) or greater. Ignoring toast...",
    );
  });

  it("silently ignores toasts with invalid duration in production", () => {
    vi.stubEnv("NODE_ENV", "production");

    act(() => {
      toast("Test message", { duration: -1 });
    });

    expect(console.warn).not.toHaveBeenCalled();
  });
});
