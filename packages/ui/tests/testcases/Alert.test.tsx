import { fireEvent, render } from "@testing-library/react";
import { AlertProvider } from "@wondesign/headless/Alert";

import { AlertBackdrop } from "@/Alert/Backdrop";
import { AlertClose } from "@/Alert/Close";
import { AlertContent } from "@/Alert/Content";
import { AlertMessage } from "@/Alert/Message";
import { AlertTitle } from "@/Alert/Title";
import { AlertTrigger } from "@/Alert/Trigger";

describe("Alerter", () => {
  it("renders the alert with default styles", () => {
    const { getByText, queryByText } = render(
      <AlertProvider>
        <AlertBackdrop>
          <AlertContent>
            <AlertTitle>Test Alert</AlertTitle>
            <AlertMessage>This is an alert</AlertMessage>
            <AlertClose>Close</AlertClose>
          </AlertContent>
        </AlertBackdrop>
        <AlertTrigger>Open</AlertTrigger>
      </AlertProvider>,
    );

    const trigger = getByText("Open");
    expect(trigger.dataset.state).toBe("closed");
    expect(queryByText("Test Alert")).toBeNull();

    fireEvent.click(trigger);
    expect(trigger.dataset.state).toBe("open");
    expect(queryByText("Test Alert")).toBeTruthy();

    const closeButton = getByText("Close");
    fireEvent.click(closeButton);
    expect(trigger.dataset.state).toBe("closed");
    expect(queryByText("Test Alert")).toBeNull();
  });

  it("renders custom alert correctly", () => {
    const { getByText, queryByText } = render(
      <AlertProvider>
        <AlertBackdrop reset>
          <AlertContent reset asChild>
            <section>
              <AlertTitle asChild>
                <h2>Test Alert</h2>
              </AlertTitle>
              <AlertMessage asChild>
                <span>This is an alert</span>
              </AlertMessage>
              <AlertClose asChild>
                <button>Close</button>
              </AlertClose>
            </section>
          </AlertContent>
        </AlertBackdrop>
        <AlertTrigger asChild>
          <button>Open</button>
        </AlertTrigger>
      </AlertProvider>,
    );

    const trigger = getByText("Open");
    expect(trigger.dataset.state).toBe("closed");
    expect(queryByText("Test Alert")).toBeNull();

    fireEvent.click(trigger);
    expect(trigger.dataset.state).toBe("open");
    expect(queryByText("Test Alert")).toBeTruthy();

    const closeButton = getByText("Close");
    fireEvent.click(closeButton);
    expect(trigger.dataset.state).toBe("closed");
    expect(queryByText("Test Alert")).toBeNull();
  });
});
