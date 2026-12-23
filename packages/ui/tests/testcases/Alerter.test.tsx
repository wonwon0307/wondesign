import { act, fireEvent, render } from "@testing-library/react";

import { Alerter } from "@/Alerter/Alerter";
import { showAlert, showConfirm } from "@/Alerter/api";

describe("Alerter", () => {
  it("shows alert and confirm correctly", () => {
    const { getByText } = render(<Alerter />);

    act(() => {
      showAlert("Test Alert", "This is a test alert");
    });

    expect(getByText("Test Alert")).toBeTruthy();

    fireEvent.click(getByText("Close"));

    act(() => {
      showConfirm("Test Confirm", "This is a test confirm");
    });

    expect(getByText("Test Confirm")).toBeTruthy();

    fireEvent.click(getByText("Cancel"));
  });

  it("shows alert and confirm with options correctly", () => {
    const { getByText } = render(<Alerter />);

    act(() => {
      showAlert("Centralized Test Alert", "This is a centralized test alert", {
        centralize: true,
        variant: "destructive",
        icon: "alert-outline",
      });
    });

    expect(getByText("Centralized Test Alert")).toBeTruthy();

    fireEvent.click(getByText("Close"));

    act(() => {
      showConfirm(
        "Centralized Test Confirm",
        "This is a centralized test confirm",
        {
          centralize: true,
          variant: "destructive",
          icon: "alert-outline",
        },
      );
    });

    expect(getByText("Centralized Test Confirm")).toBeTruthy();

    fireEvent.click(getByText("Cancel"));
  });

  it("confirms correctly", async () => {
    const { getByText } = render(<Alerter />);

    let result = null;
    act(() => {
      result = showConfirm("Test Confirm", "This is a test confirm");
    });

    expect(getByText("Test Confirm")).toBeTruthy();

    fireEvent.click(getByText("Confirm"));
    await expect(result).resolves.toBe(true);
  });

  it("should warn on console when multiple alerters are mounted in a non-production environment", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});

    render(<Alerter />);
    render(<Alerter />);

    expect(console.warn).toHaveBeenCalledWith(
      "[WonDesign UI] More than one Alerter mounted. This may lead to unexpected behavior.",
    );

    vi.restoreAllMocks();
  });

  it("should not warn even when multiple alerters are mounted in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.spyOn(console, "warn").mockImplementation(() => {});

    render(<Alerter />);
    render(<Alerter />);

    expect(console.warn).not.toHaveBeenCalled();

    vi.restoreAllMocks();
    vi.stubEnv("NODE_ENV", undefined);
  });
});
