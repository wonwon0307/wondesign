import { fireEvent, render } from "@testing-library/react";

import {
  TestFieldComponent,
  TestMultiComponent,
  TestSingleComponent,
} from "./test-component";

describe("Listbox - aria attributes", () => {
  it("should render the correct aria attributes", () => {
    const { getByRole, getByText } = render(<TestSingleComponent />);

    const listbox = getByRole("listbox");
    expect(listbox.getAttribute("aria-activedescendant")).toBeNull();
    expect(listbox.getAttribute("aria-multiselectable")).toBeNull();
    expect(listbox.getAttribute("aria-disabled")).toBeNull();
    expect(listbox.getAttribute("aria-readonly")).toBeNull();
    expect(listbox.getAttribute("aria-required")).toBeNull();
    expect(listbox.getAttribute("aria-invalid")).toBeNull();

    // when an option is active
    const option1 = getByText("Option 1");
    expect(option1.getAttribute("aria-selected")).toBe("false");
    fireEvent.click(option1);
    expect(option1.getAttribute("aria-selected")).toBe("true");
    expect(option1.dataset.active).toBe("true");
    expect(listbox.getAttribute("aria-activedescendant")).toBe(option1.id);
  });

  it("should set aria-disabled when disabled", () => {
    const { getByRole, getByText } = render(<TestSingleComponent isDisabled />);

    const listbox = getByRole("listbox");
    expect(listbox.getAttribute("aria-disabled")).toBe("true");
    expect(listbox.dataset.disabled).toBe("true");

    const option1 = getByText("Option 1");
    expect(option1.getAttribute("aria-selected")).toBe("false");
    expect(option1.dataset.disabled).toBe("true");
  });

  it("should set aria-readonly when readonly", () => {
    const { getByRole } = render(<TestSingleComponent isReadOnly />);

    const listbox = getByRole("listbox");
    expect(listbox.getAttribute("aria-readonly")).toBe("true");
    expect(listbox.dataset.readonly).toBe("true");
  });

  it("should set aria-required when required", () => {
    const { getByRole } = render(<TestSingleComponent isRequired />);

    const listbox = getByRole("listbox");
    expect(listbox.getAttribute("aria-required")).toBe("true");
    expect(listbox.dataset.required).toBe("true");
  });

  it("should set aria-invalid when invalid", () => {
    const { getByRole } = render(<TestSingleComponent isInvalid />);

    const listbox = getByRole("listbox");
    expect(listbox.getAttribute("aria-invalid")).toBe("true");
    expect(listbox.dataset.invalid).toBe("true");
  });

  it("should set aria-multiselectable when multiple", () => {
    const { getByRole } = render(<TestMultiComponent />);

    const listbox = getByRole("listbox");
    expect(listbox.getAttribute("aria-multiselectable")).toBe("true");
  });

  it("should correctly set aria attributes when Listbox is inside a Field", () => {
    const { getByTestId, getByText } = render(
      <TestFieldComponent isDisabled isInvalid isReadOnly isRequired />,
    );

    const listbox = getByTestId("content");
    const label = getByText("Field Label");
    const description = getByText("Field Description");
    const error = getByText("Field Error");

    expect(label.getAttribute("for")).toBe(listbox.id);
    expect(listbox.getAttribute("aria-describedby")).toContain(description.id);
    expect(listbox.getAttribute("aria-describedby")).toContain(error.id);
    // listbox는 div이기 때문에 aria-labelledby로 연결
    expect(listbox.getAttribute("aria-labelledby")).toBe(label.id);
  });

  it("should prefer aria-label over labelId", () => {
    const { getByRole } = render(
      <TestFieldComponent ariaLabel="Custom Label" />,
    );

    const listbox = getByRole("listbox");
    expect(listbox.getAttribute("aria-label")).toBe("Custom Label");
    expect(listbox.getAttribute("aria-labelledby")).toBeNull();
  });
});
