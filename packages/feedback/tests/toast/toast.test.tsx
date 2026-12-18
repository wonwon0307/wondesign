import { act, fireEvent, render } from "@testing-library/react";

import { createToastApi } from "@/toast/api";
import { clearToasts } from "@/toast/store";
import { TestComponent } from "./test-component";

describe("Toast - store", () => {
  const toast = createToastApi();

  it("renders, respects maxPerPosition and clears toasts correctly", () => {
    const { getByText, queryByText } = render(
      <TestComponent maxPerPosition={2} />,
    );

    act(() => {
      toast("Test Toast");
      toast("Another Test Toast");
      toast("Yet Another Test Toast");
    });

    expect(getByText("Message: Test Toast")).toBeTruthy();
    expect(getByText("Message: Another Test Toast")).toBeTruthy();
    expect(queryByText("Message: Yet Another Test Toast")).toBeNull();

    act(() => {
      clearToasts();
    });

    expect(queryByText("Message: Test Toast")).toBeNull();
    expect(queryByText("Message: Another Test Toast")).toBeNull();
    expect(queryByText("Message: Yet Another Test Toast")).toBeNull();
  });

  it("renders all types of toasts correctly", () => {
    const { getByText } = render(<TestComponent maxPerPosition={5} />);

    act(() => {
      toast("Default Toast");
      toast.success("Success Toast");
      toast.error("Error Toast");
      toast.info("Info Toast");
      toast.warning("Warning Toast");
    });

    expect(getByText("Type: default")).toBeTruthy();
    expect(getByText("Message: Default Toast")).toBeTruthy();

    expect(getByText("Type: success")).toBeTruthy();
    expect(getByText("Message: Success Toast")).toBeTruthy();

    expect(getByText("Type: error")).toBeTruthy();
    expect(getByText("Message: Error Toast")).toBeTruthy();

    expect(getByText("Type: info")).toBeTruthy();
    expect(getByText("Message: Info Toast")).toBeTruthy();

    expect(getByText("Type: warning")).toBeTruthy();
    expect(getByText("Message: Warning Toast")).toBeTruthy();

    act(() => {
      clearToasts();
    });
  });

  it("renders a toast with options correctly", () => {
    const { getByText } = render(<TestComponent />);

    act(() => {
      toast("Toast with options", {
        duration: 5000,
        position: "bottom-right",
        description: "This is a description",
      });
    });

    expect(getByText("Message: Toast with options")).toBeTruthy();
    expect(getByText("Position: bottom-right")).toBeTruthy();
    expect(getByText("Description: This is a description")).toBeTruthy();

    act(() => {
      clearToasts();
    });
  });

  it("handles dismiss and remove correctly", () => {
    const { getAllByText, getByText, queryByText } = render(
      <TestComponent maxPerPosition={5} />,
    );

    act(() => {
      toast("Toast 1", { description: "This is a description" });
      toast("Toast 2", { position: "bottom-right" });
    });

    expect(getByText("Message: Toast 1")).toBeTruthy();
    expect(getByText("Description: This is a description")).toBeTruthy();
    expect(getAllByText("Status: Open").length).toBe(2);
    expect(queryByText("Status: Closed")).toBeNull();

    fireEvent.click(getByText("Dismiss Toast 1"));
    expect(getAllByText("Status: Open").length).toBe(1);
    expect(getAllByText("Status: Closed").length).toBe(1);

    fireEvent.click(getByText("Remove Toast 1"));
    expect(queryByText("Message: Toast 1")).toBeNull();

    expect(getByText("Message: Toast 2")).toBeTruthy();
    expect(getByText("Status: Open")).toBeTruthy();

    fireEvent.click(getByText("Dismiss Toast 2"));
    expect(queryByText("Status: Open")).toBeNull();
    expect(getByText("Status: Closed")).toBeTruthy();

    fireEvent.click(getByText("Remove Toast 2"));
    expect(queryByText("Message: Toast 2")).toBeNull();
  });
});
