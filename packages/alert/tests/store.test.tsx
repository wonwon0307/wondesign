import { act, fireEvent, render } from "@testing-library/react";

import { Alerter } from "@/Alerter/Alerter";
import { showAlert } from "@/Alerter/api";
import { useAlertStore } from "@/store/hook";
import { clearAlerts } from "@/store/store";

describe("Alerter - store", () => {
  it("handles clearAll correctly", () => {
    const { getByText, queryByText } = render(<Alerter />);

    act(() => {
      showAlert("Test Alert", "This is a test alert");
      showAlert("Test Alert 2", "This is test alert 2");
      showAlert("Test Alert 3", "This is test alert 3");
    });

    expect(getByText("Test Alert")).toBeTruthy();
    expect(queryByText("Test Alert 2")).toBeNull();
    expect(queryByText("Test Alert 3")).toBeNull();

    act(() => {
      clearAlerts();
    });
    expect(queryByText("Test Alert")).toBeNull();
    expect(queryByText("Test Alert 2")).toBeNull();
    expect(queryByText("Test Alert 3")).toBeNull();
  });

  it("handles remove without dismissing prior", () => {
    // COVERAGE PURPOSE
    const TestComponent = () => {
      const { item } = useAlertStore();

      const handleClose = () => {
        item?.remove();
      };

      return (
        <div>
          {item ? item.title : null}
          <button onClick={handleClose}>Remove</button>
        </div>
      );
    };
    const { getByText, queryByText } = render(<TestComponent />);

    act(() => {
      showAlert("Test Alert", "This is a test alert");
    });

    expect(getByText("Test Alert")).toBeTruthy();
    fireEvent.click(getByText("Remove"));

    expect(queryByText("Test Alert")).toBeNull();
  });

  it("handles clearAll while an alert is closing", () => {
    // COVERAGE PURPOSE
    const TestComponent = () => {
      const { item } = useAlertStore();

      const handleDismiss = () => {
        item?.dismiss();
      };

      return (
        <div>
          {item ? item.title : null}
          <button onClick={handleDismiss}>Dismiss</button>
        </div>
      );
    };
    const { getByText, queryByText } = render(<TestComponent />);

    act(() => {
      showAlert("Test Alert", "This is a test alert");
    });

    fireEvent.click(getByText("Dismiss"));
    // dismissed but not removed yet, so it stays in the store
    expect(getByText("Test Alert")).toBeTruthy();

    act(() => {
      clearAlerts();
    });
    expect(queryByText("Test Alert")).toBeNull();
  });
});
