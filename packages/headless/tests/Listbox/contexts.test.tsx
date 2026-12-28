import { render } from "@testing-library/react";

import { MultiListboxProvider } from "@/Listbox/Multi";
import { SingleListboxProvider } from "@/Listbox/Single";
import { ListboxContent } from "@/Listbox/Content";
import { ListboxItem } from "@/Listbox/Item";
import { useListboxInternal } from "@/Listbox/contexts/listbox";
import { useMultiListbox } from "@/Listbox/contexts/multi";
import { useSingleListbox } from "@/Listbox/contexts/single";

describe("Listbox - contexts", () => {
  it("calls hooks inside MultiListboxProvider", () => {
    const TestComponent = () => {
      const ctx1 = useListboxInternal();
      const ctx2 = useMultiListbox();
      const hasContext = !!ctx1 && !!ctx2;

      return <div>{hasContext ? "has context" : "no context"}</div>;
    };

    const { getByText } = render(
      <MultiListboxProvider>
        <TestComponent />
      </MultiListboxProvider>,
    );

    expect(getByText("has context")).toBeTruthy();
  });

  it("calls hooks inside SingleListboxProvider", () => {
    const TestComponent = () => {
      const ctx1 = useListboxInternal();
      const ctx2 = useSingleListbox();
      const hasContext = !!ctx1 && !!ctx2;

      return <div>{hasContext ? "has context" : "no context"}</div>;
    };

    const { getByText } = render(
      <SingleListboxProvider>
        <TestComponent />
      </SingleListboxProvider>,
    );

    expect(getByText("has context")).toBeTruthy();
  });

  it("throws an error when ListboxContent/Item is used outside of a ListboxProvider", () => {
    expect(() => {
      render(<ListboxContent>Test</ListboxContent>);
    }).toThrow(
      "[WonDesign Headless] Listbox components must be used inside a Listbox Provider.",
    );

    expect(() => {
      render(<ListboxItem option="test">Test</ListboxItem>);
    }).toThrow(
      "[WonDesign Headless] Listbox components must be used inside a Listbox Provider.",
    );
  });

  it("throws an error when ListboxItem is used outside of a ListboxContent", () => {
    expect(() => {
      render(
        <SingleListboxProvider>
          <ListboxItem option="test">Test</ListboxItem>
        </SingleListboxProvider>,
      );
    }).toThrow(
      "[WonDesign Headless] ListboxItem must be used inside a ListboxContent.",
    );
  });

  it("throws an error when useMultiContext is used inside a SingleListboxProvider", () => {
    const TestComponent = () => {
      useMultiListbox();
      return <div>Test</div>;
    };

    expect(() => {
      render(
        <SingleListboxProvider>
          <TestComponent />
        </SingleListboxProvider>,
      );
    }).toThrow(
      "[WonDesign Headless] useMultiListbox() must be used inside a MultiListbox Provider.",
    );
  });

  it("throws an error when useSingleListbox is used inside a MultiListboxProvider", () => {
    const TestComponent = () => {
      useSingleListbox();
      return <div>Test</div>;
    };

    expect(() => {
      render(
        <MultiListboxProvider>
          <TestComponent />
        </MultiListboxProvider>,
      );
    }).toThrow(
      "[WonDesign Headless] useSingleListbox() must be used inside a SingleListbox Provider.",
    );
  });
});
