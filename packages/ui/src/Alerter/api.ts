import { addAlert, addConfirm } from "@wondesign/feedback/alert";

import type { AlertOptions, ConfirmOptions } from "./types";

export function showAlert(
  title: string,
  message: string,
  options?: AlertOptions,
): Promise<void> {
  return addAlert(title, message, options);
}

export function showConfirm(
  title: string,
  message: string,
  options?: ConfirmOptions,
): Promise<boolean> {
  return addConfirm(title, message, options);
}
