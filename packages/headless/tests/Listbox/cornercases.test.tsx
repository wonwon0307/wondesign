import { act, fireEvent, render } from "@testing-library/react";

import { MultiListboxProvider } from "@/Listbox/Multi";
import { ListboxContent } from "@/Listbox/Content";
import { ListboxItem } from "@/Listbox/Item";
import { TestSingleComponent } from "./test-component";

describe("Listbox - corner cases", () => {
  it("should not activate any item when the listbox is disabled", () => {
    const { getByTestId, getByText } = render(
      <TestSingleComponent isDisabled />,
    );

    const content = getByTestId("content");
    fireEvent.focus(content);
    expect(getByText("Option 1").getAttribute("data-active")).toBeNull();
    expect(getByText("Option 2").getAttribute("data-active")).toBeNull();
    expect(getByText("Option 3").getAttribute("data-active")).toBeNull();
  });

  it("should do nothing when focus comes in when pointer is already there", () => {
    const { getByTestId, getByText } = render(<TestSingleComponent />);

    const content = getByTestId("content");
    const option1 = getByText("Option 1");

    fireEvent.pointerMove(option1);
    expect(option1.getAttribute("data-active")).toBe("true");

    fireEvent.focus(content);
    expect(option1.getAttribute("data-active")).toBe("true");
  });

  it("keeps the active item when focus stays on the list during blur", () => {
    const { getByTestId, getByText } = render(<TestSingleComponent />);

    const content = getByTestId("content");
    const option1 = getByText("Option 1");

    act(() => {
      content.focus();
    });
    expect(option1.dataset.active).toBe("true");

    fireEvent.blur(content);
    expect(option1.dataset.active).toBe("true");
  });

  it("keeps the keyboard position on pointer leave while focused", () => {
    const { getByTestId, getByText } = render(<TestSingleComponent />);

    const content = getByTestId("content");

    act(() => {
      content.focus();
    });
    fireEvent.keyDown(content, { key: "ArrowDown" });
    fireEvent.pointerLeave(content);
    expect(getByText("Option 2").dataset.active).toBe("true");
  });

  it("does nothing on focus when there are no enabled options", () => {
    const { getByTestId } = render(
      <MultiListboxProvider>
        <ListboxContent data-testid="content">
          <ListboxItem option="option1" isDisabled>
            Option 1
          </ListboxItem>
        </ListboxContent>
      </MultiListboxProvider>,
    );
    const content = getByTestId("content");

    fireEvent.focus(content);
    expect(content.getAttribute("aria-activedescendant")).toBeNull();
  });
});
