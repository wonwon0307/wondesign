import { useRef } from "react";

import { useArrowNavigation } from "@/arrow-navigation/useArrowNavigation";
import type { UseArrowNavigationOptions } from "@/arrow-navigation/types";

export function TestComponent({
  children,
  orientation,
  loop,
  enabled,
}: Readonly<
  Partial<UseArrowNavigationOptions & { children?: React.ReactNode }>
>) {
  const containerRef = useRef<HTMLDivElement>(null);

  useArrowNavigation(containerRef, {
    itemSelector: 'button:not([aria-disabled="true"])',
    orientation,
    loop,
    enabled,
  });

  return (
    <div data-testid="list" ref={containerRef}>
      {children ?? (
        <>
          <button data-testid="item1">Item 1</button>
          <button aria-disabled="true" data-testid="item2">
            Item 2
          </button>
          <button data-testid="item3">Item 3</button>
        </>
      )}
    </div>
  );
}
