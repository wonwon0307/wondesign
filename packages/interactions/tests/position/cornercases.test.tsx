import { fireEvent, render } from "@testing-library/react";

import { TestComponent } from "./test-component";

describe("useFloatingPosition - corner cases", () => {
  it("should reset isPositioned when disabled", () => {
    const { getByText, rerender } = render(<TestComponent />);
    expect(getByText("isPositioned: true")).toBeTruthy();

    rerender(<TestComponent options={{ enabled: false }} />);

    expect(getByText("isPositioned: false")).toBeTruthy();
  });

  it("should handle no arrow ref gracefully", () => {
    const { getByText } = render(<TestComponent noArrow />);

    expect(getByText("placement: bottom, x: 0, y: 0")).toBeTruthy();
  });

  it("should not update position if trigger or floating ref is null", () => {
    const { getByText } = render(<TestComponent noFloating />);

    // effect의 early return뿐만 아니라, update()를 직접 호출해도 계산하지 않아야 한다
    fireEvent.click(getByText("Trigger"));

    expect(getByText("isPositioned: false")).toBeTruthy();
  });
});
