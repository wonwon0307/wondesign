import { addItem } from "./store";

export function addAlert<T extends object>(
  title: string,
  message: string,
  options?: T,
): Promise<void> {
  return new Promise((resolve) => {
    addItem("alert", title, message, () => resolve(), options);
  });
}

export function addConfirm<T extends object>(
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

export function addPrompt<T extends object>(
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
