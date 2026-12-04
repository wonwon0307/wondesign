import { clsx } from "clsx";

import { SidebarBodyContext } from "@/contexts/body";
import { useSidebarInternal } from "@/contexts/sidebar";
import { styles } from "./styles.css";

export interface SidebarBodyProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "id"
> {
  children: React.ReactNode;
  scope?: "app" | "page";
  keepMounted?: boolean;
  appearance?: "default" | "floating" | "inset";
}

export function SidebarBody({
  children,
  scope = "app",
  keepMounted = false,
  appearance = "default",
  className,
  "aria-label": ariaLabel,
  ...rest
}: Readonly<SidebarBodyProps>) {
  const { state, contentId, isMobile, side } = useSidebarInternal();

  const Component = scope === "app" ? "aside" : "div";
  const isHidden = state === "closed";
  const defaultLabel = scope === "app" ? "Sidebar" : undefined;

  if (isHidden && !keepMounted) return null;

  return (
    <SidebarBodyContext.Provider value={true}>
      <Component
        {...rest}
        id={contentId}
        inert={isHidden ? true : undefined}
        className={clsx(styles.sidebar({ appearance, state }), className)}
        aria-label={ariaLabel ?? defaultLabel}
        aria-hidden={isHidden ? true : undefined}
        data-appearance={appearance}
        data-device={isMobile ? "mobile" : "desktop"}
        data-side={side}
        data-state={state}
      >
        {children}
      </Component>
    </SidebarBodyContext.Provider>
  );
}
