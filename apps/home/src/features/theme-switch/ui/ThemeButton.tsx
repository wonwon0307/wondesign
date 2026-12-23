"use client";

import { useLightDark } from "@wondesign/theme/light-dark";
import { IconButton } from "@wondesign/ui/IconButton";
import { Skeleton } from "@wondesign/ui/Skeleton";

export function ThemeButton() {
  const { colorScheme, isReady } = useLightDark();

  if (!isReady) return <Skeleton width={28} height={28} />;

  return (
    <IconButton
      icon={colorScheme === "light" ? "sun-fill" : "moon-fill"}
      size={24}
      appearance="ghost"
      aria-label="Theme Settings"
    />
  );
}
