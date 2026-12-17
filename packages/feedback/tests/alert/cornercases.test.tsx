import { act, fireEvent, render } from "@testing-library/react";

import { addAlert, addConfirm, addPrompt } from "@/alert/api";
import { clearAlerts } from "@/alert/store";
import { TestComponent } from "./test-component";

describe("Alert - corner cases", () => {
  it("clears the store correctly", () => {
    const { getByText, queryByText } = render(<TestComponent />);

    expect(getByText("No Active Alert")).toBeTruthy();

    // add 3 to the queue
    act(() => {
      addAlert("Test Alert", "This is a test alert");
      addConfirm("Test Confirm", "This is a test confirm");
      addPrompt("Test Prompt", "This is a test prompt");
    });

    // expect the first alert to be active
    expect(getByText("Test Alert")).toBeTruthy();
    expect(queryByText("Test Confirm")).toBeNull();
    expect(queryByText("Test Prompt")).toBeNull();

    // COVERAGE PURPOSE
    fireEvent.click(getByText("Dismiss"));

    act(() => {
      clearAlerts();
    });

    expect(getByText("No Active Alert")).toBeTruthy();
    expect(queryByText("Test Alert")).toBeNull();
    expect(queryByText("Test Confirm")).toBeNull();
    expect(queryByText("Test Prompt")).toBeNull();
  });

  it("gracefully dismisses an already-dismissed alert", () => {
    const { getByText } = render(<TestComponent />);

    act(() => {
      addAlert("Test Alert", "This is a test alert");
    });

    fireEvent.click(getByText("Dismiss"));
    expect(getByText("Status: Closed")).toBeTruthy();

    // Attempt to dismiss again
    fireEvent.click(getByText("Dismiss"));
    expect(getByText("Status: Closed")).toBeTruthy();
  });
});
