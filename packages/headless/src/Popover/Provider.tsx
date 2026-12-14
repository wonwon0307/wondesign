import { useId, useMemo, useState } from "react";
import { useAutoFocus } from "@wondesign/interactions/auto-focus";
import { useClickOutside } from "@wondesign/interactions/click-outside";
import { useEscapeKey } from "@wondesign/interactions/escape-key";
import { useOpenState } from "@wondesign/interactions/open-state";
import { useFloatingPosition } from "@wondesign/interactions/position";
import { usePresence } from "@wondesign/interactions/presence";
import type { FloatingOptions } from "@wondesign/interactions/position";

import { PopoverContext } from "./contexts";

export interface PopoverProps extends FloatingOptions {
  children: React.ReactNode;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
  keepMounted?: boolean;
  disableOutsideClick?: boolean;
  disableEscapeKey?: boolean;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

export function PopoverProvider({
  children,
  isOpen: controlledOpen,
  onOpenChange,
  defaultOpen = false,
  keepMounted = false,
  placement: userPlacement = "bottom",
  forcePlacement = false,
  align = "center",
  offset = 4,
  padding = 8,
  disableOutsideClick = false,
  disableEscapeKey = false,
  initialFocusRef,
  returnFocusRef,
}: Readonly<PopoverProps>) {
  const {
    isOpen,
    toggle: togglePopover,
    show: showPopover,
    hide: hidePopover,
  } = useOpenState({
    controlledOpen,
    setControlledOpen: onOpenChange,
    initialState: defaultOpen,
  });
  const [titleId, setTitleId] = useState<string | undefined>(undefined);
  const [contentId, setContentId] = useState<string | undefined>(undefined);
  const [descriptionId, setDescriptionId] = useState<string | undefined>(
    undefined,
  );
  const scopeKey = useId();

  const {
    triggerRef,
    floatingRef,
    arrowRef,
    placement,
    content,
    arrow,
    isPositioned,
    update: updatePosition,
  } = useFloatingPosition<HTMLButtonElement, HTMLDialogElement, HTMLDivElement>(
    {
      enabled: isOpen,
      placement: userPlacement,
      forcePlacement,
      align,
      offset,
      padding,
    },
  );
  const { isPresent, status } = usePresence(floatingRef, isOpen);

  useClickOutside(floatingRef, hidePopover, {
    enabled: isOpen && !disableOutsideClick,
    excludeRef: triggerRef,
  });
  useEscapeKey(hidePopover, {
    enabled: isOpen && !disableEscapeKey,
    scopeRef: floatingRef,
  });
  useAutoFocus(floatingRef, {
    enabled: isOpen && isPositioned,
    returnRef: returnFocusRef ?? triggerRef,
    initialRef: initialFocusRef,
  });

  const contextValue = useMemo(
    () => ({
      isOpen,
      isPresent,
      status,
      togglePopover,
      showPopover,
      hidePopover,
      keepMounted,
      titleId,
      setTitleId,
      contentId,
      setContentId,
      descriptionId,
      setDescriptionId,
      triggerRef,
      floatingRef,
      arrowRef,
      placement,
      content,
      arrow,
      isPositioned,
      updatePosition,
      scopeKey,
    }),
    [
      isOpen,
      isPresent,
      status,
      togglePopover,
      showPopover,
      hidePopover,
      keepMounted,
      titleId,
      contentId,
      descriptionId,
      triggerRef,
      floatingRef,
      arrowRef,
      placement,
      content,
      arrow,
      isPositioned,
      updatePosition,
      scopeKey,
    ],
  );

  return (
    <PopoverContext.Provider value={contextValue}>
      {children}
    </PopoverContext.Provider>
  );
}
