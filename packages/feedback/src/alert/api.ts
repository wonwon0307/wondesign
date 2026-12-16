import { addItem } from "./store";
import type {
  BaseAlertOptions,
  BaseConfirmOptions,
  BasePromptOptions,
} from "./types";

export function addAlert<T extends BaseAlertOptions>(
  title: string,
  message: string,
  options?: T,
): Promise<void> {
  return new Promise((resolve) => {
    addItem("alert", title, message, () => resolve(), options);
  });
}

export function addConfirm<T extends BaseConfirmOptions>(
  title: string,
  message: string,
  options?: T,
): Promise<boolean> {
  return new Promise((resolve) => {
    addItem(
      "confirm",
      title,
      message,
      (value: unknown) => resolve(value as boolean),
      options,
    );
  });
}

export function addPrompt<T extends BasePromptOptions>(
  title: string,
  message: string,
  options?: T,
): Promise<string | null> {
  return new Promise((resolve) => {
    addItem(
      "prompt",
      title,
      message,
      (value: unknown) => resolve(value as string | null),
      options,
    );
  });
}
