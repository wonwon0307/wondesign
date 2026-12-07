import { SidebarProvider, type SidebarProps } from "@/contexts/Provider";
import { SidebarBody } from "@/Body/Body";
import { SidebarNav } from "@/Nav/Nav";
import { SidebarToggle } from "@/Toggle/Toggle";

interface Props extends SidebarProps {
  scope?: "app" | "page";
  keepMounted?: boolean;
  appearance?: "default" | "floating" | "inset";
  reset?: boolean;
}

export function TestComponent({
  children,
  scope = "app",
  keepMounted = false,
  appearance = "default",
  reset = false,
  ...rest
}: Readonly<Props>) {
  return (
    <SidebarProvider {...rest}>
      <SidebarBody
        scope={scope}
        keepMounted={keepMounted}
        appearance={appearance}
      >
        {reset ? children : <SidebarNav>{children}</SidebarNav>}
      </SidebarBody>
      <SidebarToggle data-testid="sidebar-toggle" />
    </SidebarProvider>
  );
}
