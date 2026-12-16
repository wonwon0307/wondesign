import { addToast } from "./store";
import type { BaseToastOptions, ToastType } from "./types";

export function createToastApi<
  T extends BaseToastOptions = BaseToastOptions,
>() {
  const dispatch = (type: ToastType, message: string, options?: T) => {
    addToast(message, { ...options, type });
  };

  function toast(message: string, options?: T) {
    dispatch("default", message, options);
  }
  function info(message: string, options?: T) {
    dispatch("info", message, options);
  }
  function success(message: string, options?: T) {
    dispatch("success", message, options);
  }
  function warning(message: string, options?: T) {
    dispatch("warning", message, options);
  }
  function error(message: string, options?: T) {
    dispatch("error", message, options);
  }

  return Object.assign(toast, {
    info,
    success,
    warning,
    error,
  });
}
