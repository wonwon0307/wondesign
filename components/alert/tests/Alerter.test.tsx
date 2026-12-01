import { fireEvent, render } from "@testing-library/react";

import { Alerter } from "@/Alerter/Alerter";
import { showAlert, showConfirm } from "@/Alerter/api";

vi.mock("@wondesign/icons", () => ({
  AppIcon: ({ icon }: { icon: string }) => <span>{icon}-icon</span>,
}));

describe("Alerter", () => {
  it("renders with default texts correctly", () => {
    const { getByText, queryByText } = render(
      <div>
        <Alerter />
        <button onClick={() => showAlert("Test Alert", "This is a test alert")}>
          Show Alert
        </button>
        <button
          onClick={() => showConfirm("Test Confirm", "This is a test confirm")}
        >
          Show Confirm
        </button>
      </div>,
    );

    // 초기에는 아무것도 안보여야한다
    expect(queryByText("Test Alert")).toBeNull();
    expect(queryByText("Test Confirm")).toBeNull();

    // Alert 버튼 클릭 시 Alert가 보여야 한다
    fireEvent.click(getByText("Show Alert"));
    expect(getByText("Close")).toBeTruthy();

    // dismiss
    fireEvent.click(getByText("Close"));
    expect(queryByText("Test Alert")).toBeNull();

    // Confirm 버튼 클릭 시 Confirm이 보여야 한다
    fireEvent.click(getByText("Show Confirm"));
    expect(getByText("Cancel")).toBeTruthy();
    expect(getByText("Confirm")).toBeTruthy();

    // dismiss
    fireEvent.click(getByText("Cancel"));
    expect(queryByText("Test Confirm")).toBeNull();
  });

  it("respects alerter-wide default texts", () => {
    const { getByText, queryByText } = render(
      <div>
        <Alerter cancelLabel="취소" closeLabel="닫기" confirmLabel="확인" />
        <button
          onClick={() =>
            showAlert("Test Alert", "This is a test alert", {
              variant: "destructive",
            })
          }
        >
          Show Alert
        </button>
        <button
          onClick={() =>
            showConfirm("Test Confirm", "This is a test confirm", {
              variant: "destructive",
            })
          }
        >
          Show Confirm
        </button>
      </div>,
    );

    fireEvent.click(getByText("Show Alert"));
    expect(queryByText("Close")).toBeNull();
    expect(getByText("닫기")).toBeTruthy();
    fireEvent.click(getByText("닫기"));
    expect(queryByText("Test Alert")).toBeNull();

    fireEvent.click(getByText("Show Confirm"));
    expect(queryByText("Cancel")).toBeNull();
    expect(queryByText("OK")).toBeNull();
    expect(getByText("취소")).toBeTruthy();
    expect(getByText("확인")).toBeTruthy();
    fireEvent.click(getByText("확인"));
    expect(queryByText("Test Confirm")).toBeNull();
  });

  it("respects per-alert override texts", () => {
    const { getByText, queryByText } = render(
      <div>
        <Alerter />
        <button
          onClick={() =>
            showAlert("Test Alert", "This is a test alert", {
              closeLabel: "Quit",
            })
          }
        >
          Show Alert
        </button>
        <button
          onClick={() =>
            showConfirm("Test Confirm", "This is a test confirm", {
              cancelLabel: "Back",
              confirmLabel: "Delete",
            })
          }
        >
          Show Confirm
        </button>
      </div>,
    );

    fireEvent.click(getByText("Show Alert"));
    expect(queryByText("Close")).toBeNull();
    expect(getByText("Quit")).toBeTruthy();
    fireEvent.click(getByText("Quit"));
    expect(queryByText("Test Alert")).toBeNull();

    fireEvent.click(getByText("Show Confirm"));
    expect(queryByText("Cancel")).toBeNull();
    expect(queryByText("OK")).toBeNull();
    expect(getByText("Back")).toBeTruthy();
    expect(getByText("Delete")).toBeTruthy();
    fireEvent.click(getByText("Back"));
    expect(queryByText("Test Confirm")).toBeNull();
  });

  it("renders alerts with icon", () => {
    const { getByText } = render(
      <div>
        <Alerter />
        <button
          onClick={() =>
            showAlert("Alert With Icon", "This is a test alert with icon", {
              icon: "download",
            })
          }
        >
          With Icon
        </button>
        <button
          onClick={() =>
            showAlert(
              "Alert With Icon Centralized",
              "This is a test alert with icon centralized",
              {
                icon: "palette",
                centralize: true,
                variant: "primary",
              },
            )
          }
        >
          With Icon Centralized
        </button>
      </div>,
    );

    fireEvent.click(getByText("With Icon"));
    expect(getByText("Alert With Icon")).toBeTruthy();
    expect(getByText("download-icon")).toBeTruthy();
    fireEvent.click(getByText("Close"));

    fireEvent.click(getByText("With Icon Centralized"));
    expect(getByText("Alert With Icon Centralized")).toBeTruthy();
    expect(getByText("palette-icon")).toBeTruthy();
    fireEvent.click(getByText("Close"));
  });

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
