"use client";

import { useLightDark } from "@wondesign/theme/light-dark";
import { IconButton } from "@wondesign/ui/IconButton";
import { Skeleton } from "@wondesign/ui/Skeleton";

export function ThemeButton() {
  const { colorScheme, isReady } = useLightDark();

  if (!isReady) return <Skeleton width={24} height={24} />;

  return (
    <IconButton
      icon={colorScheme === "light" ? "sun" : "moon"}
      size={24}
      appearance="ghost"
      aria-label="Theme Settings"
    />
  );
}
