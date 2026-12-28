import { fireEvent, render } from "@testing-library/react";

import { MultiListboxProvider } from "@/Listbox/Multi";
import { ListboxContent } from "@/Listbox/Content";
import { ListboxItem } from "@/Listbox/Item";
import { TestSingleComponent } from "./test-component";

describe("Listbox - properties", () => {
  it("supports the `asChild` prop", () => {
    const { getByTestId, getByText } = render(
      <MultiListboxProvider>
        <ListboxContent asChild data-testid="list">
          <ul>
            <ListboxItem option="option1" asChild>
              <button>Option 1</button>
            </ListboxItem>
          </ul>
        </ListboxContent>
      </MultiListboxProvider>,
    );

    const list = getByTestId("list");
    expect(list.tagName).toBe("UL");

    const option1 = getByText("Option 1");
    expect(option1.tagName).toBe("BUTTON");
  });

  it("should not select when default is prevented", () => {
    const onClick = vi.fn().mockImplementation((event) => {
      event.preventDefault();
    });

    const { getByText } = render(
      <MultiListboxProvider>
        <ListboxContent>
          <ListboxItem option="option1" onClick={onClick}>
            Option 1
          </ListboxItem>
        </ListboxContent>
      </MultiListboxProvider>,
    );

    const option1 = getByText("Option 1");
    fireEvent.click(option1);
    expect(onClick).toHaveBeenCalled();
    expect(option1.getAttribute("aria-selected")).toBe("false");
  });

  it("does not activate items when disabled", () => {
    const { getByText } = render(<TestSingleComponent isDisabled />);

    const option1 = getByText("Option 1");
    expect(option1.getAttribute("data-active")).toBeNull();

    fireEvent.pointerMove(option1);
    expect(option1.getAttribute("data-active")).toBeNull();
  });
});
