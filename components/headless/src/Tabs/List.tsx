import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useArrowNavigation } from "@wondesign/interactions/arrow-navigation";

import { AsChild } from "@/AsChild/AsChild";
import { mergeRef } from "@/utils";
import { TabsListContext, useTabsInternal } from "./contexts";

const TAB_ITEM_SELECTOR = '[role="tab"]:not([aria-disabled="true"])';

export interface TabsListProps extends Omit<
  React.ComponentProps<"div">,
  "role" | "aria-orientation"
> {
  children: React.ReactNode;
  asChild?: boolean;
  vertical?: boolean;
  loop?: boolean;
}

export function TabsList({
  children,
  asChild = false,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  vertical = false,
  loop = false,
  ref,
  ...rest
}: Readonly<TabsListProps>) {
  const { isDisabled, activeTab, updateActiveTab } = useTabsInternal();
  const listRef = useRef<HTMLDivElement>(null);
  const orientation: "vertical" | "horizontal" = vertical
    ? "vertical"
    : "horizontal";
  const mergedRef = useMemo(() => mergeRef(listRef, ref), [ref]);

  useArrowNavigation(listRef, {
    itemSelector: TAB_ITEM_SELECTOR,
    orientation,
    loop,
    enabled: !isDisabled,
  });

  useLayoutEffect(() => {
    const container = listRef.current;
    if (!container) return;

    const enabledTabs =
      container.querySelectorAll<HTMLElement>(TAB_ITEM_SELECTOR);
    if (enabledTabs.length === 0) {
      if (process.env.NODE_ENV !== "production" && !isDisabled) {
        console.warn(
          `[WonDesign Headless] No enabled tabs found — ` +
            `every tab is either disabled or missing. ` +
            `The tablist is unusable until at least one tab is enabled.`,
        );
      }
      return;
    }

    // 이미 active 탭이 있으면 그대로 둔다.
    const hasActiveMatch = Array.from(enabledTabs).some(
      (item) => item.dataset.value === activeTab,
    );
    if (hasActiveMatch) return;

    // active 탭이 없으면 첫번째 탭을 활성화한다.
    const firstTab = enabledTabs[0].dataset.value;
    if (firstTab) updateActiveTab(firstTab);
  }, [activeTab, children, isDisabled, updateActiveTab]);

  useEffect(() => {
    if (
      process.env.NODE_ENV !== "production" &&
      !ariaLabel &&
      !ariaLabelledBy
    ) {
      console.warn(
        "[WonDesign Headless] It is strongly recommended to provide either an aria-label or aria-labelledby for the tablist element.",
      );
    }
  }, [ariaLabel, ariaLabelledBy]);

  const Component = asChild ? AsChild : "div";

  const contextValue = useMemo(
    () => ({
      orientation,
    }),
    [orientation],
  );

  return (
    <TabsListContext.Provider value={contextValue}>
      <Component
        {...rest}
        ref={mergedRef}
        role="tablist"
        aria-orientation={orientation}
        aria-label={ariaLabelledBy ? undefined : ariaLabel}
        aria-labelledby={ariaLabelledBy}
        data-orientation={orientation}
        data-disabled={isDisabled || undefined}
      >
        {children}
      </Component>
    </TabsListContext.Provider>
  );
}
