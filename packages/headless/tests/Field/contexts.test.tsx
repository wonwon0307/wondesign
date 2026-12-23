import { render } from "@testing-library/react";

import { FieldProvider } from "@/Field/Provider";
import { FieldDescription } from "@/Field/Description";
import { FieldError } from "@/Field/Error";
import { FieldLabel } from "@/Field/Label";
import { useField } from "@/Field/contexts";

describe("Field - contexts", () => {
  it("calls useField inside the provider", () => {
    const TestComponent = () => {
      const context = useField();
      return <div>{context ? "has context" : "no context"}</div>;
    };

    const { getByText } = render(
      <FieldProvider>
        <TestComponent />
      </FieldProvider>,
    );

    expect(getByText("has context")).toBeTruthy();
  });

  it("throws when Field.Label/Description/Error are used outside of FieldProvider", () => {
    expect(() => render(<FieldLabel>Label</FieldLabel>)).toThrow();
    expect(() =>
      render(<FieldDescription>Description</FieldDescription>),
    ).toThrow();
    expect(() => render(<FieldError>Error</FieldError>)).toThrow();
  });
});
