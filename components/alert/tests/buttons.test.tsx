import { act, fireEvent, render } from "@testing-library/react";

import { Alerter } from "@/Alerter/Alerter";
import { showAlert, showConfirm, showPrompt } from "@/Alerter/api";

describe("Alerter", () => {
  it("respects default labels", () => {
    const { getByText, queryByText } = render(
      <Alerter closeLabel="닫기" cancelLabel="취소" confirmLabel="확인" />,
    );

    act(() => {
      showAlert("Test Alert", "This is a test alert");
    });
    expect(queryByText("Close")).toBeNull();
    expect(getByText("닫기")).toBeTruthy();
    fireEvent.click(getByText("닫기"));

    act(() => {
      showConfirm("Test Confirm", "This is a test confirm");
    });
    expect(queryByText("Cancel")).toBeNull();
    expect(getByText("취소")).toBeTruthy();
    expect(getByText("확인")).toBeTruthy();
    fireEvent.click(getByText("취소"));

    act(() => {
      showPrompt("Test Prompt", "This is a test prompt");
    });
    expect(queryByText("Cancel")).toBeNull();
    expect(getByText("취소")).toBeTruthy();
    expect(getByText("확인")).toBeTruthy();
    fireEvent.click(getByText("취소"));
  });

  it("respects per-api labels", () => {
    const { getByText, queryByText } = render(
      <Alerter closeLabel="닫기" cancelLabel="취소" confirmLabel="확인" />,
    );
    act(() => {
      showAlert("Test Alert", "This is a test alert", { closeLabel: "OK" });
    });
    expect(queryByText("Close")).toBeNull();
    expect(getByText("OK")).toBeTruthy();
    fireEvent.click(getByText("OK"));

    act(() => {
      showConfirm("Test Confirm", "This is a test confirm", {
        cancelLabel: "Back",
        confirmLabel: "Next",
      });
    });
    expect(queryByText("Cancel")).toBeNull();
    expect(getByText("Back")).toBeTruthy();
    expect(getByText("Next")).toBeTruthy();
    fireEvent.click(getByText("Back"));

    act(() => {
      showPrompt("Test Prompt", "This is a test prompt", {
        cancelLabel: "Back",
        confirmLabel: "Next",
      });
    });
    expect(queryByText("Cancel")).toBeNull();
    expect(getByText("Back")).toBeTruthy();
    expect(getByText("Next")).toBeTruthy();
    fireEvent.click(getByText("Back"));
  });

  it("handles confirm correctly", async () => {
    const { getByText } = render(<Alerter />);

    let result = null;
    act(() => {
      result = showConfirm("Test Confirm", "This is a test confirm");
    });
    expect(getByText("Cancel")).toBeTruthy();
    fireEvent.click(getByText("Cancel"));
    await expect(result).resolves.toBe(false);

    act(() => {
      result = showConfirm("Test Confirm", "This is a test confirm");
    });
    expect(getByText("Confirm")).toBeTruthy();
    fireEvent.click(getByText("Confirm"));
    await expect(result).resolves.toBe(true);
  });

  it("handles prompt correctly", async () => {
    const { getByPlaceholderText, getByText } = render(<Alerter />);

    let result = null;
    act(() => {
      result = showPrompt("Test Prompt", "This is a test prompt");
    });
    expect(getByText("Cancel")).toBeTruthy();
    fireEvent.click(getByText("Cancel"));
    await expect(result).resolves.toBe(null);

    act(() => {
      result = showPrompt("Test Prompt", "This is a test prompt", {
        defaultValue: "Test Prompt",
        placeholder: "Enter something",
      });
    });
    expect(getByText("Confirm")).toBeTruthy();
    fireEvent.change(getByPlaceholderText("Enter something"), {
      target: { value: "New Value" },
    });
    fireEvent.click(getByText("Confirm"));
    await expect(result).resolves.toBe("New Value");
  });

  it("handles prompt submit using enter key", async () => {
    const { getByRole, getByText } = render(<Alerter />);

    let result = null;
    act(() => {
      result = showPrompt("Test Prompt", "This is a test prompt", {
        defaultValue: "Test Prompt",
        placeholder: "Enter something",
      });
    });
    expect(getByText("Confirm")).toBeTruthy();
    fireEvent.submit(getByRole("alertdialog"));
    await expect(result).resolves.toBe("Test Prompt");
  });
});
