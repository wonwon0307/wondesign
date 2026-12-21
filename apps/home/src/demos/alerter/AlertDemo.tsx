"use client";

import {
  showAlert,
  showConfirm,
  type AlertOptions,
  type ConfirmOptions,
} from "@wondesign/ui/Alerter";
import { Button } from "@wondesign/ui/Button";

type Props = AlertOptions &
  ConfirmOptions & {
    type: "alert" | "confirm";
    label: string;
    title: string;
    description: string;
  };

export function AlertDemo({
  type,
  label,
  title,
  description,
  ...options
}: Readonly<Props>) {
  const show = type === "alert" ? showAlert : showConfirm;

  return (
    <Button onClick={() => void show(title, description, options)}>
      {label}
    </Button>
  );
}
