import { fireEvent, render } from "@testing-library/react";
import { PopoverProvider } from "@wondesign/headless/Popover";

import { PopoverArrow } from "@/Popover/Arrow";
import { PopoverClose } from "@/Popover/Close";
import { PopoverContent } from "@/Popover/Content";
import { PopoverTitle } from "@/Popover/Title";
import { PopoverDescription } from "@/Popover/Description";
import { PopoverTrigger } from "@/Popover/Trigger";

describe("Popover", () => {
  it("renders with popover correctly", () => {
    const { getByText, queryByText } = render(
      <PopoverProvider>
        <PopoverContent>
          <PopoverTitle>Title</PopoverTitle>
          <PopoverDescription>Description</PopoverDescription>
          Content
          <PopoverClose>Close</PopoverClose>
          <PopoverArrow />
        </PopoverContent>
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

  it("renders with custom components and styles correctly", () => {
    const { getByText, queryByText } = render(
      <PopoverProvider>
        <PopoverContent reset asChild>
          <section>
            <PopoverTitle asChild>
              <span>Title</span>
            </PopoverTitle>
            <PopoverDescription asChild>
              <span>Description</span>
            </PopoverDescription>
            Content
            <PopoverClose asChild>
              <button>Close</button>
            </PopoverClose>
            <PopoverArrow>
              <span>Arrow</span>
            </PopoverArrow>
          </section>
        </PopoverContent>
        <PopoverTrigger asChild>
          <button>Trigger</button>
        </PopoverTrigger>
      </PopoverProvider>,
    );

    expect(queryByText("Title")).toBeNull();
    expect(queryByText("Content")).toBeNull();

    fireEvent.click(getByText("Trigger"));
    expect(getByText("Title")).toBeTruthy();
    expect(getByText("Content")).toBeTruthy();
  });
});
