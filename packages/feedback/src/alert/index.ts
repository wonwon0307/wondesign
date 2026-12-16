export { addAlert, addConfirm, addPrompt } from "./api";
export { useAlertStore } from "./hook";
export { clearAlerts } from "./store";

export type { UseAlertStoreOptions } from "./hook";

export type {
  BaseItem,
  BaseAlertItem,
  BaseConfirmItem,
  BasePromptItem,
  BaseAlertOptions,
  BaseConfirmOptions,
  BasePromptOptions,
  AlertComponentProps,
  ConfirmComponentProps,
  PromptComponentProps,
} from "./types";
