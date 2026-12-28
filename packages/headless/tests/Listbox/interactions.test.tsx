import { fireEvent, render } from "@testing-library/react";

import { TestSingleComponent } from "./test-component";

describe("Listbox - interactions", () => {
  const scrollSpy = vi.spyOn(Element.prototype, "scrollIntoView");

  it("should activate the first item on content focus, and deactivate on content blur when no item is selected", () => {
    const { getByRole, getByTestId, getByText } = render(
      <TestSingleComponent />,
    );

    const content = getByTestId("content");
    const option1 = getByText("Option 1");
    expect(option1.getAttribute("data-active")).toBeNull();

    fireEvent.focus(content);
    expect(option1.getAttribute("data-active")).toBe("true");
    expect(scrollSpy).toHaveBeenCalledWith({ block: "nearest" });
    expect(scrollSpy.mock.contexts.at(-1)).toBe(
      getByRole("option", { name: "Option 1" }),
    );

    fireEvent.blur(content);
    expect(option1.getAttribute("data-active")).toBeNull();
  });

  it("should activate the selected item on content focus", () => {
    const { getByTestId, getByText } = render(
      <TestSingleComponent selected="option2" />,
    );

    const content = getByTestId("content");
    const option1 = getByText("Option 1");
    const option2 = getByText("Option 2");
    expect(option1.getAttribute("data-active")).toBeNull();
    expect(option2.getAttribute("data-active")).toBeNull();

    fireEvent.focus(content);
    expect(option2.getAttribute("data-active")).toBe("true");
  });

  it("should correctly handle arrow presses", () => {
    const { getByTestId, getByText } = render(<TestSingleComponent />);

    const content = getByTestId("content");
    const option1 = getByText("Option 1");
    const option2 = getByText("Option 2");
    const option3 = getByText("Option 3");
    expect(option1.getAttribute("data-active")).toBeNull();
    expect(option2.getAttribute("data-active")).toBeNull();
    expect(option3.getAttribute("data-active")).toBeNull();

    fireEvent.keyDown(content, { key: "ArrowDown" });
    expect(option1.getAttribute("data-active")).toBe("true");

    // shouldn't wrap when loop is false
    fireEvent.keyDown(content, { key: "ArrowDown" });
    fireEvent.keyDown(content, { key: "ArrowDown" });
    fireEvent.keyDown(content, { key: "ArrowDown" });
    expect(option3.getAttribute("data-active")).toBe("true");

    fireEvent.keyDown(content, { key: "ArrowUp" });
    expect(option2.getAttribute("data-active")).toBe("true");

    // shouldn't wrap when loop is false
    fireEvent.keyDown(content, { key: "ArrowUp" });
    fireEvent.keyDown(content, { key: "ArrowUp" });
    expect(option1.getAttribute("data-active")).toBe("true");

    // do nothing on left/right arrows
    fireEvent.keyDown(content, { key: "ArrowLeft" });
    expect(option1.getAttribute("data-active")).toBe("true");

    fireEvent.keyDown(content, { key: "ArrowRight" });
    expect(option1.getAttribute("data-active")).toBe("true");

    // do nothing when pressed with modifier keys
    // 대표로 하나만 테스트
    fireEvent.keyDown(content, { key: "ArrowDown", ctrlKey: true });
    expect(option1.getAttribute("data-active")).toBe("true");
  });

  it("should wrap with arrow keys when loop is true", () => {
    const { getByTestId, getByText } = render(<TestSingleComponent loop />);

    const content = getByTestId("content");
    const option1 = getByText("Option 1");
    const option3 = getByText("Option 3");

    fireEvent.focus(content);
    expect(option1.getAttribute("data-active")).toBe("true");

    fireEvent.keyDown(content, { key: "ArrowUp" });
    expect(option3.getAttribute("data-active")).toBe("true");

    fireEvent.keyDown(content, { key: "ArrowDown" });
    expect(option1.getAttribute("data-active")).toBe("true");

    fireEvent.keyDown(content, { key: "ArrowUp" });
    expect(option3.getAttribute("data-active")).toBe("true");
  });

  it("should correctly handle home/end presses", () => {
    const { getByTestId, getByText } = render(<TestSingleComponent />);

    const content = getByTestId("content");
    const option1 = getByText("Option 1");
    const option3 = getByText("Option 3");

    fireEvent.focus(content);
    expect(option1.getAttribute("data-active")).toBe("true");
    expect(option3.getAttribute("data-active")).toBeNull();

    fireEvent.keyDown(content, { key: "End" });
    expect(option1.getAttribute("data-active")).toBeNull();
    expect(option3.getAttribute("data-active")).toBe("true");

    fireEvent.keyDown(content, { key: "Home" });
    expect(option1.getAttribute("data-active")).toBe("true");
    expect(option3.getAttribute("data-active")).toBeNull();
  });

  it("should correctly handle enter/space presses", () => {
    const { getByTestId, getByText } = render(<TestSingleComponent />);

    const content = getByTestId("content");
    const option1 = getByText("Option 1");
    const option2 = getByText("Option 2");

    fireEvent.keyDown(content, { key: "ArrowDown" });
    expect(option1.getAttribute("data-active")).toBe("true");

    fireEvent.keyDown(content, { key: "Enter" });
    expect(option1.getAttribute("data-selected")).toBe("true");
    expect(option2.getAttribute("data-selected")).toBeNull();

    fireEvent.keyDown(content, { key: "ArrowDown" });
    expect(option2.getAttribute("data-active")).toBe("true");

    fireEvent.keyDown(content, { key: " " });
    expect(option1.getAttribute("data-selected")).toBeNull();
    expect(option2.getAttribute("data-selected")).toBe("true");
  });

  it("should correctly deactivate item on pointer leave", () => {
    const { getByText } = render(<TestSingleComponent />);

    const option1 = getByText("Option 1");

    fireEvent.pointerMove(option1);
    expect(option1.getAttribute("data-active")).toBe("true");

    fireEvent.pointerLeave(option1);
    expect(option1.getAttribute("data-active")).toBeNull();
  });
});
