import { act, fireEvent, render } from "@testing-library/react";
import { AlertProvider } from "@wondesign/headless/Alert";

import { Alerter } from "@/Alert/Alerter";
import { showAlert, showConfirm } from "@/Alert/api";
import { AlertBackdrop } from "@/Alert/Backdrop";
import { AlertClose } from "@/Alert/Close";
import { AlertContent } from "@/Alert/Content";
import { AlertMessage } from "@/Alert/Message";
import { AlertTitle } from "@/Alert/Title";
import type { AlertItem } from "@/Alert/types";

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
        icon: "error-circle",
      });
    });

    expect(getByText("Centralized Test Alert")).toBeTruthy();

    fireEvent.click(getByText("Close"));

    act(() => {
      showConfirm(
        "Centralized Test Confirm",
        "This is a centralized test confirm",
        { centralize: true, variant: "destructive", icon: "error-circle" },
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

  it("renders custom alert correctly", () => {
    const CustomAlert = ({ alert }: { alert: AlertItem }) => {
      return (
        <AlertProvider isOpen={alert.isOpen} onOpenChange={alert.remove}>
          <AlertBackdrop reset>
            <AlertContent reset asChild>
              <section>
                <AlertTitle asChild>
                  <h4>{alert.title}</h4>
                </AlertTitle>
                <AlertMessage asChild>
                  <span>{alert.message}</span>
                </AlertMessage>
                <AlertClose reset>{alert.closeLabel}</AlertClose>
              </section>
            </AlertContent>
          </AlertBackdrop>
        </AlertProvider>
      );
    };

    const { getByText, queryByText } = render(
      <Alerter AlertComponent={CustomAlert} />,
    );

    act(() => {
      showAlert("Custom Alert", "This is a custom alert", { closeLabel: "OK" });
    });

    expect(getByText("Custom Alert")).toBeTruthy();

    fireEvent.click(getByText("OK"));
    expect(queryByText("Custom Alert")).toBeNull();
  });
});
