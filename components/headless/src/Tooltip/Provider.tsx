import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { useClickOutside } from "@wondesign/interactions/click-outside";
import { useEscapeKey } from "@wondesign/interactions/escape-key";
import { useLongPress } from "@wondesign/interactions/long-press";
import { useOpenState } from "@wondesign/interactions/open-state";
import { useFloatingPosition } from "@wondesign/interactions/position";
import { usePresence } from "@wondesign/interactions/presence";
import type { FloatingOptions } from "@wondesign/interactions/position";

import { TooltipContext } from "./contexts";

export interface TooltipProps extends FloatingOptions {
  children: React.ReactNode;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  keepMounted?: boolean;
  showDelay?: number;
  hideDelay?: number;
}

export function TooltipProvider({
  children,
  isOpen: controlledOpen,
  onOpenChange,
  keepMounted = false,
  showDelay = 300,
  hideDelay = 0,
  placement: userPlacement = "bottom",
  forcePlacement = false,
  align = "center",
  offset = 4,
  padding = 8,
}: Readonly<TooltipProps>) {
  const {
    isOpen,
    show: showImmediate,
    hide: hideImmediate,
  } = useOpenState({ controlledOpen, setControlledOpen: onOpenChange });
  const {
    triggerRef,
    floatingRef,
    arrowRef,
    placement,
    isPositioned,
    update: updatePosition,
    content,
    arrow,
  } = useFloatingPosition({
    enabled: isOpen,
    placement: userPlacement,
    forcePlacement,
    align,
    offset,
    padding,
  });
  const [tooltipId, setTooltipId] = useState<string | undefined>(undefined);
  const timer = useRef<NodeJS.Timeout | null>(null);
  const { isPresent, status } = usePresence(floatingRef, isOpen);
  const scopeKey = useId();

  useClickOutside(floatingRef, hideImmediate, {
    enabled: isOpen,
    excludeRef: triggerRef,
  });
  // 롱터치는 터치 자체에 delay가 있기 때문에, show에 delay를 주지 않는다.
  useLongPress(triggerRef, showImmediate, { enabled: !isOpen });
  useEscapeKey(hideImmediate, { enabled: isOpen });

  const showWithDelay = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(showImmediate, showDelay);
  }, [showImmediate, showDelay]);

  const hideWithDelay = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(hideImmediate, hideDelay);
  }, [hideImmediate, hideDelay]);

  const clearTimer = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  // 컴포넌트가 언마운트될 때 타이머 정리.
  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const contextValue = useMemo(
    () => ({
      isOpen,
      isPresent,
      status,
      keepMounted,
      showImmediate,
      showWithDelay,
      hideImmediate,
      hideWithDelay,
      clearTimer,
      tooltipId,
      setTooltipId,
      triggerRef,
      floatingRef,
      arrowRef,
      placement,
      isPositioned,
      updatePosition,
      content,
      arrow,
      scopeKey,
    }),
    [
      triggerRef,
      floatingRef,
      arrowRef,
      isOpen,
      isPresent,
      status,
      keepMounted,
      showImmediate,
      showWithDelay,
      hideImmediate,
      hideWithDelay,
      clearTimer,
      tooltipId,
      placement,
      isPositioned,
      updatePosition,
      content,
      arrow,
      scopeKey,
    ],
  );

  return (
    <TooltipContext.Provider value={contextValue}>
      {children}
    </TooltipContext.Provider>
  );
}
