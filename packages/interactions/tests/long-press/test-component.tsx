import { useRef } from "react";

import { useLongPress, type LongPressOptions } from "@/long-press/useLongPress";

export function TestComponent({
  disabled = false,
  onLongPress,
  ...options
}: {
  disabled?: boolean;
  onLongPress: () => void;
} & LongPressOptions) {
  const ref = useRef<HTMLDivElement | null>(null);

  useLongPress(ref, onLongPress, {
    enabled: !disabled,
    threshold: 1000,
    ...options,
  });

  return (
    <div ref={ref} data-testid="test-component">
      Test Component
    </div>
  );
}
