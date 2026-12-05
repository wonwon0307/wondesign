import { render } from "@testing-library/react";

import { TextTooltip } from "@/Tooltip/TextTooltip";

describe("TextTooltip", () => {
  describe("simple tooltip", () => {
    it("renders a simple tooltip correctly", () => {
      const { getByText } = render(
        <TextTooltip text="Tooltip text" keepMounted>
          Hover me
        </TextTooltip>,
      );

      expect(getByText("Hover me")).toBeTruthy();
      expect(getByText("Tooltip text")).toBeTruthy();
    });

    it("renders non-string text correctly", () => {
      const { getByText } = render(
        <TextTooltip
          text={<span style={{ color: "red" }}>Tooltip text</span>}
          keepMounted
        >
          Hover me
        </TextTooltip>,
      );

      expect(getByText("Hover me")).toBeTruthy();
      expect(getByText("Tooltip text")).toBeTruthy();
    });

    it("renders correctly with left and right content", () => {
      const { getByText } = render(
        <TextTooltip
          text="Tooltip text"
          left={<span>Left</span>}
          right={<span>Right</span>}
          keepMounted
        >
          Hover me
        </TextTooltip>,
      );

      expect(getByText("Left")).toBeTruthy();
      expect(getByText("Tooltip text")).toBeTruthy();
      expect(getByText("Right")).toBeTruthy();
    });
  });
});
