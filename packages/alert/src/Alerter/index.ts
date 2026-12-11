export { Alerter } from "./Alerter";
export { showAlert, showConfirm, showPrompt } from "./api";

export { clearAlerts } from "@/store/store";

export type { AlerterProps } from "./Alerter";
export type {
  AlertItem,
  ConfirmItem,
  PromptItem,
  AlerterItem,
  AlertOptions,
  ConfirmOptions,
  PromptOptions,
  AlertComponentProps,
  ConfirmComponentProps,
  PromptComponentProps,
} from "./types";
