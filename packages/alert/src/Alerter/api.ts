import { addAlert, addConfirm, addPrompt } from "@/store/api";
import type { AlertOptions, ConfirmOptions, PromptOptions } from "./types";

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

export function showPrompt(
  title: string,
  message: string,
  options?: PromptOptions,
): Promise<string | null> {
  return addPrompt(title, message, options);
}
