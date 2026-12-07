import { addToast } from "@/store/store";
import type { ToastOptions, ToastType } from "./types";

export function createToastApi<T extends ToastOptions = ToastOptions>() {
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

export const toast = createToastApi();
