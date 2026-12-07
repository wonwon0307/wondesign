import { notFound } from "next/navigation";
import {
  SidebarProvider,
  SidebarBody,
  SidebarNav,
} from "@wondesign/ui/Sidebar";
import { getSidebar } from "@wondocs/core/sidebar";

import { SidebarItem } from "@/widgets/sidebar";
import { styles } from "./styles.css";

interface Props {
  children: React.ReactNode;
  params: Promise<{ collection: string }>;
}

export async function DocumentLayout({ children, params }: Readonly<Props>) {
  const { collection } = await params;

  if (!collection || (collection !== "foundations" && collection !== "ui")) {
    notFound();
  }

  const sidebarItems = getSidebar(collection);

  return (
    <SidebarProvider shortkey="Mod+B" defaultOpen mobileBreakpoint={1024}>
      <div className={styles.layout}>
        <SidebarBody keepMounted className={styles.sidebar}>
          <SidebarNav>
            {sidebarItems.map((item, idx) => (
              <SidebarItem key={`${item.type}-${idx}`} item={item} />
            ))}
          </SidebarNav>
        </SidebarBody>
        <div className={styles.main}>{children}</div>
      </div>
    </SidebarProvider>
  );
}
