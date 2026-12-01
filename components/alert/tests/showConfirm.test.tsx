import { useState } from "react";
import { fireEvent, render, waitFor } from "@testing-library/react";

import { Alerter, AlerterProps } from "@/Alerter/Alerter";
import { showConfirm } from "@/Alerter/api";

function TestComponent({
  apiTexts,
  ...props
}: AlerterProps & { apiTexts?: boolean }) {
  const [result, setResult] = useState<boolean | null>(null);

  const handleConfirm = async () => {
    const result = await showConfirm("Test Confirm", "This is a test confirm", {
      ...(apiTexts ? { cancelLabel: "Back", confirmLabel: "Delete" } : {}),
    });
    setResult(result);
  };
  return (
    <div>
      <Alerter {...props} />
      <button onClick={handleConfirm}>Show Confirm</button>
      {result !== null && <p>Result: {result.toString()}</p>}
    </div>
  );
}

describe("Alerter - showConfirm", () => {
  it("renders with default texts correctly", async () => {
    const { getByText, queryByText } = render(<TestComponent />);

    // 초기에는 아무것도 안보여야한다
    expect(queryByText("Test Confirm")).toBeNull();

    // Confirm 버튼 클릭 시 Confirm이 보여야 한다
    fireEvent.click(getByText("Show Confirm"));
    expect(getByText("Cancel")).toBeTruthy();
    expect(getByText("Confirm")).toBeTruthy();

    // dismiss
    fireEvent.click(getByText("Cancel"));
    expect(queryByText("Test Confirm")).toBeNull();
    await waitFor(() => expect(queryByText("Result: false")).toBeTruthy());
  });

  it("respects alerter-wide default texts", async () => {
    const { getByText, queryByText } = render(
      <TestComponent cancelLabel="취소" confirmLabel="확인" />,
    );

    fireEvent.click(getByText("Show Confirm"));
    expect(queryByText("Cancel")).toBeNull();
    expect(queryByText("OK")).toBeNull();
    expect(getByText("취소")).toBeTruthy();
    expect(getByText("확인")).toBeTruthy();
    fireEvent.click(getByText("확인"));
    expect(queryByText("Test Confirm")).toBeNull();
    await waitFor(() => expect(queryByText("Result: true")).toBeTruthy());
  });

  it("respects per-confirm override texts", async () => {
    const { getByText, queryByText } = render(<TestComponent apiTexts />);

    fireEvent.click(getByText("Show Confirm"));
    expect(queryByText("Cancel")).toBeNull();
    expect(queryByText("Confirm")).toBeNull();
    expect(getByText("Back")).toBeTruthy();
    expect(getByText("Delete")).toBeTruthy();
    fireEvent.click(getByText("Back"));
    expect(queryByText("Test Confirm")).toBeNull();
    await waitFor(() => expect(queryByText("Result: false")).toBeTruthy());
  });
});
