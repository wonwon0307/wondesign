import { fireEvent, render } from "@testing-library/react";

import { useAlertStore } from "@/store/hook";
import { addAlert } from "@/store/store";

function TestComponent() {
  const { alert, clearAll, dismiss, remove } = useAlertStore();

  return (
    <div>
      <button onClick={() => addAlert("Test Alert", "This is a test alert")}>
        Show Alert
      </button>
      <button onClick={() => clearAll()}>Delete All</button>
      <button onClick={() => dismiss()}>Dismiss {alert?.title}</button>
      <button onClick={() => remove()}>Remove {alert?.title}</button>
      {alert && (
        <div data-testid="alert">
          {alert?.title} state: {alert?.isOpen ? "open" : "closed"}
        </div>
      )}
    </div>
  );
}

describe("Alerter - corner cases", () => {
  it("correctly handles dismiss and reject corner cases", () => {
    const { getByText, queryByTestId } = render(<TestComponent />);

    // coverage purpose: does nothing
    fireEvent.click(getByText("Dismiss"));
    fireEvent.click(getByText("Remove"));

    fireEvent.click(getByText("Show Alert"));
    expect(getByText("Test Alert state: open")).toBeTruthy();

    fireEvent.click(getByText("Dismiss Test Alert"));
    expect(getByText("Test Alert state: closed")).toBeTruthy();

    fireEvent.click(getByText("Remove Test Alert"));
    expect(queryByTestId("alert")).toBeNull();
  });

  it("deletes alert without dismissing it first", () => {
    const { getByText, queryByTestId } = render(<TestComponent />);

    fireEvent.click(getByText("Show Alert"));
    expect(getByText("Test Alert state: open")).toBeTruthy();

    fireEvent.click(getByText("Remove Test Alert"));
    expect(queryByTestId("alert")).toBeNull();
  });

  it("handles clearAll correctly", () => {
    const { getByText, queryByTestId } = render(<TestComponent />);

    fireEvent.click(getByText("Show Alert"));
    fireEvent.click(getByText("Show Alert"));
    fireEvent.click(getByText("Show Alert"));
    expect(getByText("Test Alert state: open")).toBeTruthy();

    fireEvent.click(getByText("Delete All"));
    expect(queryByTestId("alert")).toBeNull();
  });
});
