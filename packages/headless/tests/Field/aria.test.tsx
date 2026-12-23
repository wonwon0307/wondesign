import { render } from "@testing-library/react";

import { FieldControl } from "@/Field/Control";
import { TestComponent } from "./test-component";

describe("Field - aria attributes", () => {
  it("should link label, description, and error to the control correctly", () => {
    const { getByTestId, getByText } = render(
      <TestComponent
        label="Test Label"
        description="Test Description"
        error="Test Error"
      >
        <FieldControl>
          <input type="text" data-testid="test-input" />
        </FieldControl>
      </TestComponent>,
    );

    const input = getByTestId("test-input");
    const label = getByText("Test Label");
    const description = getByText("Test Description");
    const error = getByText("Test Error");

    expect(label.getAttribute("for")).toBe(input.id);
    expect(input.getAttribute("aria-describedby")).toContain(description.id);
    expect(input.getAttribute("aria-describedby")).toContain(error.id);
  });
});
