export { Toaster, toast, clearToasts } from "@wondesign/toast";

export type {
  ToastType,
  ToastPosition,
  ToastAction,
  ToastOptions,
  ToastComponentProps,
  ToastItem,
  ToasterProps,
} from "@wondesign/toast";

// re-export the base module as well
// clearToasts are the same thing between the two modules
export { addToast, useToastStore } from "@wondesign/toast/store";

export type { UseToastStoreResult } from "@wondesign/toast/store";
export type { BaseToastOptions, BaseToastItem } from "@wondesign/toast/store";
