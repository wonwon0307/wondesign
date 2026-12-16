// Alerter
export { Alerter } from "./Alerter";
export type { AlerterProps } from "./Alerter";
export type {
  AlerterItem,
  AlertComponentProps,
  ConfirmComponentProps,
  PromptComponentProps,
} from "@wondesign/alert";

// Imperative API
export { showAlert, showConfirm } from "./api";
export { showPrompt, clearAlerts } from "@wondesign/alert"; // will switch soon
export type {
  AlertItem,
  AlertOptions,
  ConfirmItem,
  ConfirmOptions,
} from "./types";
