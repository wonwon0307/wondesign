import { fireEvent, render } from "@testing-library/react";
import { PopoverProvider } from "@wondesign/headless/Popover";

import { PopoverArrow } from "@/Popover/Arrow";
import { PopoverCard } from "@/Popover/Card";
import { PopoverTitle } from "@/Popover/Title";
import { PopoverTrigger } from "@/Popover/Trigger";

describe("PopoverCard", () => {
  it("renders with shortcut props correctly", () => {
    const { getByText, queryByText } = render(
      <PopoverProvider>
        <PopoverCard title="Title" arrow>
          Content
        </PopoverCard>
        <PopoverTrigger>Trigger</PopoverTrigger>
      </PopoverProvider>,
    );

    // not visible until triggered
    expect(queryByText("Title")).toBeNull();
    expect(queryByText("Content")).toBeNull();

    fireEvent.click(getByText("Trigger"));
    expect(getByText("Title")).toBeTruthy();
    expect(getByText("Content")).toBeTruthy();
  });

  it("renders without shortcut props correctly", () => {
    const { getByTestId, getByText, queryByText } = render(
      <PopoverProvider>
        <PopoverCard>
          <PopoverTitle asChild>
            <span>Custom Title</span>
          </PopoverTitle>
          <div>Content</div>
          <PopoverArrow>
            <div data-testid="custom-arrow" />
          </PopoverArrow>
        </PopoverCard>
        <PopoverTrigger>Trigger</PopoverTrigger>
      </PopoverProvider>,
    );

    // not visible until triggered
    expect(queryByText("Custom Title")).toBeNull();
    expect(queryByText("Content")).toBeNull();

    fireEvent.click(getByText("Trigger"));
    expect(getByText("Custom Title")).toBeTruthy();
    expect(getByText("Content")).toBeTruthy();
    expect(getByTestId("custom-arrow")).toBeTruthy();
  });
});
