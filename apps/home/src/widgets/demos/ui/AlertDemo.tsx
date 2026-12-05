"use client";

import { showAlert, showConfirm } from "@wondesign/ui/Alert";
import { type IconName } from "@wondesign/ui/AppIcon";
import { Button } from "@wondesign/ui/Button";

interface Props {
  type: "alert" | "confirm";
  label: string;
  title: string;
  description: string;
  icon?: IconName;
  centralize?: boolean;
  variant?: "primary" | "secondary" | "destructive";
  closeLabel?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  // shown as an alert once the confirm is confirmed
  followUp?: { title: string; description: string };
  // shown as alerts at the same time as the item, so they wait in the queue
  queued?: { title: string; description: string }[];
}

export function AlertDemo({
  type,
  label,
  title,
  description,
  icon,
  centralize,
  variant,
  closeLabel,
  confirmLabel,
  cancelLabel,
  followUp,
  queued = [],
}: Readonly<Props>) {
  const alert = async () => {
    await showAlert(title, description, {
      icon,
      centralize,
      variant,
      closeLabel,
    });
  };

  const confirm = async () => {
    const confirmed = await showConfirm(title, description, {
      icon,
      centralize,
      variant,
      confirmLabel,
      cancelLabel,
    });

    if (confirmed && followUp) {
      await showAlert(followUp.title, followUp.description);
    }
  };

  const handleClick = () => {
    void (type === "alert" ? alert() : confirm());
    queued.forEach((item) => void showAlert(item.title, item.description));
  };

  return (
    <Button
      variant={variant === "destructive" ? "destructive" : "primary"}
      onClick={handleClick}
    >
      {label}
    </Button>
  );
}
