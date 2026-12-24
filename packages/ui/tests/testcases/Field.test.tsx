import { render } from "@testing-library/react";
import { FieldProvider } from "@wondesign/headless/Field";

import { FieldDescription } from "@/Field/Description";
import { FieldError } from "@/Field/Error";
import { FieldLabel } from "@/Field/Label";

describe("Field", () => {
  it("renders correctly", () => {
    const { getByText } = render(
      <FieldProvider>
        <FieldLabel>Label</FieldLabel>
        <FieldDescription>Description</FieldDescription>
        <FieldError>Error</FieldError>
      </FieldProvider>,
    );

    expect(getByText("Label")).toBeTruthy();
    expect(getByText("Description")).toBeTruthy();
    expect(getByText("Error")).toBeTruthy();
  });

  it("renders custom components correctly", () => {
    const { getByText } = render(
      <FieldProvider>
        <FieldLabel asChild>
          <label>Label</label>
        </FieldLabel>
        <FieldDescription asChild>
          <span>Description</span>
        </FieldDescription>
        <FieldError asChild>
          <span>Error</span>
        </FieldError>
      </FieldProvider>,
    );

    expect(getByText("Label")).toBeTruthy();
    expect(getByText("Description")).toBeTruthy();
    expect(getByText("Error")).toBeTruthy();
  });
});
