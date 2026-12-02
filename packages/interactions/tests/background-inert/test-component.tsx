import { useRef } from "react";

import { useBackgroundInert } from "@/background-inert/useBackgroundInert";

export function TestComponent({
  children,
  enabled = false,
}: Readonly<{
  children: React.ReactNode;
  enabled?: boolean;
}>) {
  const containerRef = useRef<HTMLDivElement>(null);
  useBackgroundInert(containerRef, { enabled });

  return <div ref={containerRef}>{children}</div>;
}
