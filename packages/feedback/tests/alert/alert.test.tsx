import { act, fireEvent, render } from "@testing-library/react";

import { addAlert, addConfirm, addPrompt } from "@/alert/api";
import { TestComponent } from "./test-component";

describe("Alert - store", () => {
  it("renders no active alert correctly", () => {
    const { getByText } = render(<TestComponent />);

    expect(getByText("No Active Alert")).toBeTruthy();
  });

  it("renders active alert correctly", () => {
    const { getByText } = render(<TestComponent />);

    act(() => {
      addAlert("Test Alert", "This is a test alert");
    });

    expect(getByText("Type: alert")).toBeTruthy();
    expect(getByText("Status: Open")).toBeTruthy();
    expect(getByText("Test Alert")).toBeTruthy();
    expect(getByText("This is a test alert")).toBeTruthy();

    fireEvent.click(getByText("Dismiss"));
    expect(getByText("Status: Closed")).toBeTruthy();

    fireEvent.click(getByText("Remove"));
    expect(getByText("No Active Alert")).toBeTruthy();
  });

  it("renders confirm alert correctly", () => {
    const { getByText } = render(<TestComponent />);

    act(() => {
      addConfirm("Test Confirm", "This is a test confirm");
    });

    expect(getByText("Type: confirm")).toBeTruthy();
    expect(getByText("Status: Open")).toBeTruthy();
    expect(getByText("Test Confirm")).toBeTruthy();
    expect(getByText("This is a test confirm")).toBeTruthy();

    fireEvent.click(getByText("Dismiss"));
    expect(getByText("Status: Closed")).toBeTruthy();

    fireEvent.click(getByText("Remove"));
    expect(getByText("No Active Alert")).toBeTruthy();
  });

  it("renders prompt alert correctly", () => {
    const { getByText } = render(<TestComponent />);

    act(() => {
      addPrompt("Test Prompt", "This is a test prompt");
    });

    expect(getByText("Type: prompt")).toBeTruthy();
    expect(getByText("Status: Open")).toBeTruthy();
    expect(getByText("Test Prompt")).toBeTruthy();
    expect(getByText("This is a test prompt")).toBeTruthy();

    fireEvent.click(getByText("Dismiss"));
    expect(getByText("Status: Closed")).toBeTruthy();

    fireEvent.click(getByText("Remove"));
    expect(getByText("No Active Alert")).toBeTruthy();
  });

  it("handles remove without dismissing", () => {
    const { getByText } = render(<TestComponent />);

    act(() => {
      addAlert("Test Alert", "This is a test alert");
    });

    fireEvent.click(getByText("Remove"));
    expect(getByText("No Active Alert")).toBeTruthy();
  });
});
