import { act, fireEvent, render } from "@testing-library/react";

import { Alerter } from "@/Alerter/Alerter";
import { showAlert, showConfirm, showPrompt } from "@/Alerter/api";

describe("Alerter", () => {
  it("renders alert, confirm and prompt using APIs correctly", () => {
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

    act(() => {
      showPrompt("Test Prompt", "This is a test prompt");
    });
    expect(getByText("Test Prompt")).toBeTruthy();
    fireEvent.click(getByText("Cancel"));
  });

  it("only shows one alert at a time, and queues ones called while another is active", () => {
    const { getByText, queryByText } = render(<Alerter />);

    act(() => {
      showAlert("Test Alert 1", "This is the first test alert");
    });
    expect(getByText("Test Alert 1")).toBeTruthy();

    act(() => {
      showAlert("Test Alert 2", "This is the second test alert");
    });
    expect(queryByText("Test Alert 2")).toBeNull();

    fireEvent.click(getByText("Close"));
    expect(queryByText("Test Alert 1")).toBeNull();
    expect(getByText("Test Alert 2")).toBeTruthy();

    fireEvent.click(getByText("Close"));
    expect(queryByText("Test Alert 2")).toBeNull();
  });

  it("warns in console when multiple alerters are mounted", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});

    render(
      <div>
        <Alerter />
        <Alerter />
      </div>,
    );

    expect(console.warn).toHaveBeenCalledWith(
      "[WonDesign Alert] More than one Alerter mounted. This may lead to unexpected behavior.",
    );
    vi.restoreAllMocks();
  });
});
