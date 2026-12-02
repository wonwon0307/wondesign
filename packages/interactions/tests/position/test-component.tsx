import { useFloatingPosition } from "@/position/useFloatingPosition";
import { UseFloatingPositionOptions } from "@/position/types";

export function TestComponent({
  options = {},
  noArrow = false,
  noFloating = false,
}: Readonly<{
  options?: UseFloatingPositionOptions;
  noArrow?: boolean;
  noFloating?: boolean;
}>) {
  const {
    triggerRef,
    floatingRef,
    arrowRef,
    placement,
    content,
    arrow,
    isPositioned,
    update,
  } = useFloatingPosition(options);

  return (
    <div>
      <button ref={triggerRef} onClick={update}>
        Trigger
      </button>
      <div>isPositioned: {String(isPositioned)}</div>
      <div ref={noFloating ? undefined : floatingRef} data-floating>
        placement: {placement}, x: {content.x}, y: {content.y}
        {!noArrow && (
          <div ref={arrowRef}>
            Arrow (x: {arrow.x}, y: {arrow.y})
          </div>
        )}
      </div>
    </div>
  );
}
