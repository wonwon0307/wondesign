import { fireEvent, render } from "@testing-library/react";

import { Alerter } from "@/Alerter/Alerter";
import { showAlert } from "@/Alerter/api";

vi.mock("@wondesign/icons", () => ({
  AppIcon: ({ icon }: { icon: string }) => <span>{icon}-icon</span>,
}));

describe("Alerter - showAlert", () => {
  it("renders with default text correctly", () => {
    const { getByText, queryByText } = render(
      <div>
        <Alerter />
        <button onClick={() => showAlert("Test Alert", "This is a test alert")}>
          Show Alert
        </button>
      </div>,
    );

    // 초기에는 아무것도 안보여야한다
    expect(queryByText("Test Alert")).toBeNull();

    // Alert 버튼 클릭 시 Alert가 보여야 한다
    fireEvent.click(getByText("Show Alert"));
    expect(getByText("Close")).toBeTruthy();

    // dismiss
    fireEvent.click(getByText("Close"));
    expect(queryByText("Test Alert")).toBeNull();
  });

  it("respects alerter-wide default text", () => {
    const { getByText, queryByText } = render(
      <div>
        <Alerter closeLabel="닫기" />
        <button
          onClick={() =>
            showAlert("Test Alert", "This is a test alert", {
              variant: "destructive",
            })
          }
        >
          Show Alert
        </button>
      </div>,
    );

    fireEvent.click(getByText("Show Alert"));
    expect(queryByText("Close")).toBeNull();
    expect(getByText("닫기")).toBeTruthy();
    fireEvent.click(getByText("닫기"));
    expect(queryByText("Test Alert")).toBeNull();
  });

  it("respects per-alert override text", () => {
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
      </div>,
    );

    fireEvent.click(getByText("Show Alert"));
    expect(queryByText("Close")).toBeNull();
    expect(getByText("Quit")).toBeTruthy();
    fireEvent.click(getByText("Quit"));
    expect(queryByText("Test Alert")).toBeNull();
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
});
