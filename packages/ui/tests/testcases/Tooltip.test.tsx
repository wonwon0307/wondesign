import { render } from "@testing-library/react";
import { TooltipProvider } from "@wondesign/headless/Tooltip";

import { TextTooltip } from "@/Tooltip/TextTooltip";
import { TooltipArrow } from "@/Tooltip/Arrow";
import { TooltipContent } from "@/Tooltip/Content";
import { TooltipTrigger } from "@/Tooltip/Trigger";

describe("Tooltip", () => {
  it("renders a text tooltip correctly", () => {
    const { getByText } = render(
      <TextTooltip text="Tooltip text" keepMounted>
        Hover me
      </TextTooltip>,
    );

    expect(getByText("Hover me")).toBeTruthy();
    expect(getByText("Tooltip text")).toBeTruthy();
  });

  it("renders non-string text tooltip correctly", () => {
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

  it("renders text tooltip correctly with left and right content", () => {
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

  it("renders custom tooltip correctly", () => {
    const { getByText } = render(
      <TooltipProvider keepMounted>
        <TooltipTrigger reset>Trigger</TooltipTrigger>
        <TooltipContent reset>
          Custom Tooltip Content
          <TooltipArrow>Custom Arrow</TooltipArrow>
        </TooltipContent>
      </TooltipProvider>,
    );

    expect(getByText("Trigger")).toBeTruthy();
    expect(getByText("Custom Tooltip Content")).toBeTruthy();
    expect(getByText("Custom Arrow")).toBeTruthy();
  });
});
