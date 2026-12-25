import { render } from "@testing-library/react";

import { SwitchRoot } from "@/Switch/Root";
import { SwitchThumb } from "@/Switch/Thumb";
import { useSwitch } from "@/Switch/contexts";

describe("Switch - contexts", () => {
  it("calls useSwitch inside SwitchRoot", () => {
    const TestComponent = () => {
      const context = useSwitch();

      return <div>{context ? "has context" : "no context"}</div>;
    };

    const { getByText } = render(
      <SwitchRoot>
        <TestComponent />
        <SwitchThumb />
      </SwitchRoot>,
    );

    expect(getByText("has context")).toBeTruthy();
  });

  it("throws when SwitchThumb is used outside SwitchRoot", () => {
    expect(() => render(<SwitchThumb />)).toThrow(
      "[WonDesign Headless] useSwitch() must be used inside a Switch component.",
    );
  });
});
