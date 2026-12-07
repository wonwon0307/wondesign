import { Fragment } from "react";
import { Button, type ButtonProps } from "@wondesign/headless/Button";
import { AppIcon } from "@wondesign/icons";
import { useShortkeyDisplay } from "@wondesign/interactions/shortkey";
import { clsx } from "clsx";

import { useSidebarInternal } from "@/contexts/sidebar";
import { styles } from "./styles.css";

export type SidebarToggleProps = ButtonProps;
// tooltip?: React.ReactNode | true;

export function SidebarToggle({
  children = <DefaultToggleIcon />,
  className,
  "aria-label": ariaLabel = "Toggle sidebar",
  ...rest
}: Readonly<SidebarToggleProps>) {
  const { collapse, state, toggle, side, isMobile, contentId, shortkey } =
    useSidebarInternal();
  const keys = useShortkeyDisplay(shortkey);
  /*
  if (!disableTooltip && shortkey) {
    return (
      <Tooltip
        placement={side === "left" ? "right" : "left"}
        text={<Keyboard shortkey={shortkey} />}
        asChild
      >
        <HeadlessToggle {...rest} className={clsx(styles.toggle, className)}>
          {children}
        </HeadlessToggle>
      </Tooltip>
    );
  }
*/
  return (
    <Button
      {...rest}
      onClick={toggle}
      isDisabled={collapse === "disable" && !isMobile}
      className={clsx(styles.toggle, className)}
      aria-controls={contentId}
      aria-expanded={state !== "closed"}
      aria-label={ariaLabel}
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
