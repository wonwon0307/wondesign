import { addAlert, addConfirm } from "@wondesign/alert/store";

import type { AlertOptions, ConfirmOptions } from "./types";

export function showAlert(
  title: string,
  message: string,
  options?: AlertOptions,
) {
  return addAlert(title, message, options);
}

export function showConfirm(
  title: string,
  message: string,
  options?: ConfirmOptions,
) {
  return addConfirm(title, message, options);
}
