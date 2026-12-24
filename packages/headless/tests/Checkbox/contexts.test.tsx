import { render } from "@testing-library/react";

import { CheckboxRoot } from "@/Checkbox/Root";
import { CheckboxIndicator } from "@/Checkbox/Indicator";
import { useCheckbox } from "@/Checkbox/contexts";

describe("Checkbox - contexts", () => {
  it("calls useCheckbox inside CheckboxRoot", () => {
    const TestComponent = () => {
      const context = useCheckbox();

      return <div>{context ? "has context" : "no context"}</div>;
    };

    const { getByText } = render(
      <CheckboxRoot>
        <TestComponent />
        <CheckboxIndicator />
      </CheckboxRoot>,
    );

    expect(getByText("has context")).toBeTruthy();
  });

  it("throws when CheckboxIndicator is used outside CheckboxRoot", () => {
    expect(() => render(<CheckboxIndicator />)).toThrow(
      "[WonDesign Headless] useCheckbox() must be used inside a Checkbox component.",
    );
  });
});
