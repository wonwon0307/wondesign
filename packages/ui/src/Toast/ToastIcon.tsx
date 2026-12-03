import { AppIcon, type IconName } from "@wondesign/icons";
import type { ToastType } from "@wondesign/toast";

interface Props {
  variant: ToastType;
  icon?: React.ReactNode;
}

export function ToastIcon({ variant, icon }: Readonly<Props>) {
  if (icon) return icon;

  return <AppIcon icon={getIconName(variant)} size={24} />;
}

function getIconName(type: ToastType): IconName {
  switch (type) {
    case "success":
      return "check-circle";
    case "error":
      return "error-circle";
    case "info":
      return "info";
    case "warning":
      return "warning";
    default:
      return "bell";
  }
}
