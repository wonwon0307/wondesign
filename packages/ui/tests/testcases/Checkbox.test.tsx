import { fireEvent, render } from "@testing-library/react";

import { Checkbox } from "@/Checkbox/Checkbox";
import { CheckboxField } from "@/Checkbox/Field";
import { CheckboxIndicator } from "@/Checkbox/Indicator";
import { CheckboxRoot } from "@/Checkbox/Root";

describe("Checkbox", () => {
  it("renders with visible label correctly", () => {
    const { getByText } = render(<Checkbox label="Accept terms" />);

    const checkbox = getByText("Accept terms");
    expect(checkbox).toBeTruthy();
    expect(checkbox.dataset.state).toBe("unchecked");

    fireEvent.click(checkbox);
    expect(checkbox.dataset.state).toBe("checked");
  });

  it("renders with aria-label correctly", () => {
    const { getByLabelText } = render(<Checkbox aria-label="Accept terms" />);

    const checkbox = getByLabelText("Accept terms");
    expect(checkbox).toBeTruthy();
    expect(checkbox.dataset.state).toBe("unchecked");

    fireEvent.click(checkbox);
    expect(checkbox.dataset.state).toBe("checked");
  });
});

describe("CheckboxField", () => {
  it("renders with all 3 states correctly", () => {
    const { getByRole, rerender } = render(
      <CheckboxField label="Accept terms" />,
    );

    const checkbox = getByRole("checkbox");
    expect(checkbox).toBeTruthy();
    expect(checkbox.dataset.state).toBe("unchecked");

    fireEvent.click(checkbox);
    expect(checkbox.dataset.state).toBe("checked");

    rerender(<CheckboxField label="Accept terms" indeterminate />);

    expect(checkbox.dataset.state).toBe("indeterminate");
  });

  it("renders with description and error correctly", () => {
    const { getByRole, getByText } = render(
      <CheckboxField
        label="Accept terms"
        description="Please read the terms carefully."
        error="You must accept the terms."
      />,
    );

    const description = getByText("Please read the terms carefully.");
    expect(description).toBeTruthy();

    const error = getByText("You must accept the terms.");
    expect(error).toBeTruthy();

    // error가 있을 때, 체크박스는 invalid여야 한다
    const checkbox = getByRole("checkbox");
    expect(checkbox).toBeTruthy();
    expect(checkbox.getAttribute("aria-invalid")).toBe("true");
    expect(checkbox.dataset.invalid).toBe("true");
  });
});

describe("Checkbox - custom component", () => {
  it("renders with custom components correctly", () => {
    const { getByRole } = render(
      <CheckboxRoot asChild>
        <button type="button">
          <CheckboxIndicator>Check</CheckboxIndicator>
        </button>
      </CheckboxRoot>,
    );

    const checkbox = getByRole("checkbox");
    expect(checkbox).toBeTruthy();
    expect(checkbox.dataset.state).toBe("unchecked");

    fireEvent.click(checkbox);
    expect(checkbox.dataset.state).toBe("checked");
  });
});
