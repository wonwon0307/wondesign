import { act, fireEvent, render } from "@testing-library/react";

import { TestMultiComponent, TestMultiFieldComponent } from "./test-component";

describe("Listbox - properties (multi)", () => {
  it("respects the `defaultSelected` prop (multi)", () => {
    const { getByText } = render(
      <TestMultiComponent defaultSelected={["option1", "option2"]} />,
    );

    const option1 = getByText("Option 1");
    expect(option1.getAttribute("aria-selected")).toBe("true");
    const option2 = getByText("Option 2");
    expect(option2.getAttribute("aria-selected")).toBe("true");
  });

  it("supports controlled mode (multi)", () => {
    const onSelectedChange = vi.fn();

    const { getByText } = render(
      <TestMultiComponent
        selected={["option1"]}
        onSelectedChange={onSelectedChange}
      />,
    );

    const option1 = getByText("Option 1");
    expect(option1.getAttribute("aria-selected")).toBe("true");

    fireEvent.click(getByText("Option 2"));
    expect(onSelectedChange).toHaveBeenCalledWith(["option1", "option2"]);
  });

  it("renders a hidden select when name is provided (multi)", () => {
    const { getByTestId, getByText, rerender } = render(
      <form name="form" data-testid="form">
        <TestMultiFieldComponent name="listbox-name" form="form" />
      </form>,
    );

    const form = getByTestId("form");
    const hiddenSelect = form.querySelector("select");
    expect(hiddenSelect).toBeTruthy();
    expect(hiddenSelect!.getAttribute("name")).toBe("listbox-name");

    // try submitting when invalid
    rerender(
      <form id="form" data-testid="form">
        <TestMultiFieldComponent name="listbox-name" form="form" isRequired />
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
    fireEvent.click(getByText("Option 2"));
  });
});
