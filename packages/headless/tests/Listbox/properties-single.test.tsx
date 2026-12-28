import { act, fireEvent, render } from "@testing-library/react";

import { TestFieldComponent, TestSingleComponent } from "./test-component";

describe("Listbox - properties (single)", () => {
  it("respects the `defaultSelected` prop (single)", () => {
    const { getByText } = render(
      <TestSingleComponent defaultSelected="option2" />,
    );

    const option2 = getByText("Option 2");
    expect(option2.getAttribute("aria-selected")).toBe("true");
  });

  it("supports controlled mode (single)", () => {
    const onSelectedChange = vi.fn();

    const { getByText } = render(
      <TestSingleComponent
        selected="option2"
        onSelectedChange={onSelectedChange}
      />,
    );

    const option2 = getByText("Option 2");
    expect(option2.getAttribute("aria-selected")).toBe("true");

    fireEvent.click(getByText("Option 1"));
    expect(onSelectedChange).toHaveBeenCalledWith("option1");
  });

  it("renders a hidden select when name is provided (single)", () => {
    const { getByTestId, getByText, rerender } = render(
      <form name="form" data-testid="form">
        <TestFieldComponent name="listbox-name" form="form" />
      </form>,
    );

    const form = getByTestId("form");
    const hiddenSelect = form.querySelector("select");
    expect(hiddenSelect).toBeTruthy();
    expect(hiddenSelect!.getAttribute("name")).toBe("listbox-name");

    // try submitting when invalid
    rerender(
      <form id="form" data-testid="form">
        <TestFieldComponent name="listbox-name" form="form" isRequired />
      </form>,
    );

    const form2 = getByTestId("form") as HTMLFormElement;
    const content = getByTestId("content");
    expect(document.activeElement).not.toBe(content);

    // invalid가 되면, focus가 content로 이동해야한다
    act(() => {
      form2.requestSubmit();
    });
    expect(document.activeElement).toBe(content);

    // COVERAGE PURPOSE
    fireEvent.click(getByText("Option 1"));
  });
});
