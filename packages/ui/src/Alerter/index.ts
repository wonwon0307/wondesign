// Alerter
export { Alerter } from "./Alerter";
export type { AlerterProps } from "./Alerter";
export type {
  AlertComponentProps,
  ConfirmComponentProps,
  PromptComponentProps,
} from "@wondesign/feedback/alert";

// Imperative API
export { showAlert, showConfirm } from "./api"; // showPrompt coming soon
export { clearAlerts } from "@wondesign/feedback/alert";
export type {
  AlertItem,
  AlertOptions,
  ConfirmItem,
  ConfirmOptions,
} from "./types";
