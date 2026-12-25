import { fireEvent, render } from "@testing-library/react";

import { SwitchField } from "@/Switch/Field";
import { SwitchRoot } from "@/Switch/Root";
import { Switch } from "@/Switch/Switch";
import { SwitchThumb } from "@/Switch/Thumb";

describe("Switch", () => {
  it("renders with visible label correctly", () => {
    const { getByText } = render(<Switch label="Test Label" />);

    const switchEl = getByText("Test Label");
    expect(switchEl).toBeTruthy();
    expect(switchEl.dataset.state).toBe("unchecked");

    fireEvent.click(switchEl);
    expect(switchEl.dataset.state).toBe("checked");
  });

  it("renders with aria-label correctly", () => {
    const { getByLabelText } = render(<Switch aria-label="Test Aria Label" />);

    const switchEl = getByLabelText("Test Aria Label");
    expect(switchEl).toBeTruthy();
    expect(switchEl.dataset.state).toBe("unchecked");

    fireEvent.click(switchEl);
    expect(switchEl.dataset.state).toBe("checked");
  });
});

describe("SwitchField", () => {
  it("renders correctly", () => {
    const { getByRole, getByText } = render(<SwitchField label="Test Label" />);

    const labelEl = getByText("Test Label");
    expect(labelEl).toBeTruthy();

    const switchEl = getByRole("switch");
    expect(switchEl).toBeTruthy();
    expect(switchEl.dataset.state).toBe("unchecked");

    fireEvent.click(switchEl);
    expect(switchEl.dataset.state).toBe("checked");
  });

  it("renders with description correctly", () => {
    const { getByRole, getByText } = render(
      <SwitchField label="Test Label" description="Test Description" />,
    );

    const switchEl = getByRole("switch");
    expect(switchEl).toBeTruthy();
    expect(switchEl.dataset.state).toBe("unchecked");

    const descriptionEl = getByText("Test Description");
    expect(descriptionEl).toBeTruthy();
  });

  it("renders with error correctly", () => {
    const { getByRole, getByText } = render(
      <SwitchField label="Test Label" error="Test Error" />,
    );

    const switchEl = getByRole("switch");
    expect(switchEl).toBeTruthy();
    expect(switchEl.dataset.state).toBe("unchecked");

    const errorEl = getByText("Test Error");
    expect(errorEl).toBeTruthy();
  });

  it("renders error only when both description and error are provided", () => {
    const { getByRole, getByText, queryByText } = render(
      <SwitchField
        label="Test Label"
        description="Test Description"
        error="Test Error"
      />,
    );

    const switchEl = getByRole("switch");
    expect(switchEl).toBeTruthy();
    expect(switchEl.dataset.state).toBe("unchecked");

    expect(queryByText("Test Description")).toBeNull();

    const errorEl = getByText("Test Error");
    expect(errorEl).toBeTruthy();
  });
});

describe("Switch - custom component", () => {
  it("renders with custom components correctly", () => {
    const { getByRole } = render(
      <SwitchRoot asChild>
        <button type="button">
          <SwitchThumb>Thumb</SwitchThumb>
        </button>
      </SwitchRoot>,
    );

    const switchEl = getByRole("switch");
    expect(switchEl).toBeTruthy();
    expect(switchEl.dataset.state).toBe("unchecked");

    fireEvent.click(switchEl);
    expect(switchEl.dataset.state).toBe("checked");
  });
});
