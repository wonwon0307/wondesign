import { fireEvent, render } from "@testing-library/react";

import { Alerter } from "@/Alerter/Alerter";
import { showAlert } from "@/Alerter/api";

describe("Alerter", () => {
  it("shows the next alert in queue when the current alert is deleted", () => {
    const callTwo = () => {
      showAlert("Test Alert 1", "This is the first test alert");
      showAlert("Test Alert 2", "This is the second test alert");
    };
    const { getByText, queryByText } = render(
      <div>
        <Alerter />
        <button onClick={callTwo}>Show Alert</button>
      </div>,
    );

    fireEvent.click(getByText("Show Alert"));
    expect(getByText("Test Alert 1")).toBeTruthy();

    fireEvent.click(getByText("Close"));
    expect(queryByText("Test Alert 1")).toBeNull();
    expect(getByText("Test Alert 2")).toBeTruthy();

    // The next alert in the queue should be shown
    expect(getByText("Close")).toBeTruthy();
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
