import { addAlert } from "@/store/store";
import type { AlertOptions, ConfirmOptions } from "./types";

export function showAlert(
  title: string,
  message: string,
  options?: AlertOptions,
): Promise<void> {
  return addAlert(title, message, {
    ...options,
    type: "alert",
  }).then(() => {});
}

export function showConfirm(
  title: string,
  message: string,
  options?: ConfirmOptions,
): Promise<boolean> {
  return addAlert(title, message, {
    ...options,
    type: "confirm",
  });
}
