import { renderHook } from "@testing-library/react";

import { useOpenState } from "@/open-state/useOpenState";
import type { UseOpenStateOptions } from "@/open-state/types";

describe("useOpenState - corner cases", () => {
  it("should keep show and hide stable across renders", () => {
    const setControlledOpen = vi.fn();
    const { result, rerender } = renderHook(
      (props: UseOpenStateOptions) => useOpenState(props),
      { initialProps: { controlledOpen: false, setControlledOpen } },
    );
    const { show, hide } = result.current;

    rerender({ controlledOpen: true, setControlledOpen });

    expect(result.current.show).toBe(show);
    expect(result.current.hide).toBe(hide);
  });

  it("should change show and hide when setControlledOpen changes", () => {
    const { result, rerender } = renderHook(
      (props: UseOpenStateOptions) => useOpenState(props),
      { initialProps: { controlledOpen: false, setControlledOpen: vi.fn() } },
    );
    const { show, hide } = result.current;

    rerender({ controlledOpen: false, setControlledOpen: vi.fn() });

    expect(result.current.show).not.toBe(show);
    expect(result.current.hide).not.toBe(hide);
  });
});
