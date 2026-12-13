import { render } from "@testing-library/react";

import { ThemeBreak } from "@/ThemeBreak/ThemeBreak";

describe("ThemeBreak", () => {
  it("renders correctly", () => {
    const { getByTestId } = render(
      <>
        <ThemeBreak data-testid="default" />
        <ThemeBreak color="blue" bold width={40} data-testid="with-props" />
      </>,
    );

    expect(getByTestId("default")).toBeTruthy();
    expect(getByTestId("with-props")).toBeTruthy();
  });
});
