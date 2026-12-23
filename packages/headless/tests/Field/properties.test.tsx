import { render } from "@testing-library/react";

import { FieldProvider } from "@/Field/Provider";
import { FieldError } from "@/Field/Error";
import { FieldDescription } from "@/Field/Description";
import { FieldLabel } from "@/Field/Label";

describe("Field - properties", () => {
  it("respects the `asChild` prop", () => {
    const { getByTestId } = render(
      <FieldProvider>
        <FieldLabel asChild>
          <p data-testid="test-label">Test Label</p>
        </FieldLabel>
        <FieldDescription asChild>
          <span data-testid="test-description">Test Description</span>
        </FieldDescription>
        <FieldError asChild>
          <span data-testid="test-error">Test Error</span>
        </FieldError>
      </FieldProvider>,
    );

    expect(getByTestId("test-label").tagName).toBe("P");
    expect(getByTestId("test-description").tagName).toBe("SPAN");
    expect(getByTestId("test-error").tagName).toBe("SPAN");
  });
});
