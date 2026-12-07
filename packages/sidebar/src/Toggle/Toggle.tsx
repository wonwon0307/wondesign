import { Fragment } from "react";
import { Button, type ButtonProps } from "@wondesign/headless/Button";
import {
  TooltipArrow,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  useTooltip,
} from "@wondesign/headless/Tooltip";
import { AppIcon } from "@wondesign/icons";
import { useShortkeyDisplay } from "@wondesign/interactions/shortkey";
import { clsx } from "clsx";

import { useSidebarInternal } from "@/contexts/sidebar";
import { styles, vars } from "./styles.css";

export interface SidebarToggleProps extends ButtonProps {
  tooltip?: React.ReactNode;
  reset?: boolean;
}

export function SidebarToggle({
  children = <DefaultToggleIcon />,
  tooltip,
  reset = false,
  "aria-label": ariaLabel,
  ...rest
}: Readonly<SidebarToggleProps>) {
  const { state, side } = useSidebarInternal();

  const defaultLabel = state === "expanded" ? "Close sidebar" : "Open sidebar";
  const finalLabel = ariaLabel ?? defaultLabel;

  if (!reset) {
    return (
      <TooltipProvider placement={side === "left" ? "right" : "left"}>
        <TooltipTrigger asChild>
          <Toggle reset={reset} {...rest} aria-label={finalLabel}>
            {children}
          </Toggle>
        </TooltipTrigger>
        <ToggleTooltip>{tooltip ?? defaultLabel}</ToggleTooltip>
      </TooltipProvider>
    );
  }

  return (
    <Toggle reset={reset} {...rest} aria-label={finalLabel}>
      {children}
    </Toggle>
  );
}

function Toggle({
  children,
  reset,
  className,
  ...rest
}: Readonly<SidebarToggleProps>) {
  const { collapse, state, toggle, side, isMobile, contentId, shortkey } =
    useSidebarInternal();
  const keys = useShortkeyDisplay(shortkey);

  return (
    <Button
      {...rest}
      onClick={toggle}
      isDisabled={collapse === "disable" && !isMobile}
      className={clsx(styles.toggle({ reset }), className)}
      aria-controls={contentId}
      aria-expanded={state !== "closed"}
      aria-keyshortcuts={keys ? keys.keyShortcuts : undefined}
      data-open={state === "expanded"}
      data-side={side}
      data-state={state}
      data-device={isMobile ? "mobile" : "desktop"}
    >
      {children}
    </Button>
  );
}

function DefaultToggleIcon() {
  return (
    <Fragment>
      <span className={styles.sidebarIcon}>
        <AppIcon icon="sidebar" />
      </span>
      <span className={styles.arrowIcon}>
        <AppIcon icon="sidebar-arrow" />
      </span>
    </Fragment>
  );
}

function ToggleTooltip({ children }: Readonly<{ children: React.ReactNode }>) {
  const { arrow, content, isPositioned } = useTooltip();

  return (
    <TooltipContent
      className={styles.tooltip({ isPositioned })}
      style={{
        [vars.contentX]: `${content.x}px`,
        [vars.contentY]: `${content.y}px`,
      }}
    >
      {children}
      <TooltipArrow
        className={styles.arrow}
        style={{
          [vars.arrowX]: `${arrow.x}px`,
          [vars.arrowY]: `${arrow.y}px`,
        }}
      />
    </TooltipContent>
  );
}
