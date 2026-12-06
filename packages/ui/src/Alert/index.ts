export { Alerter } from "./Alerter";
export type { AlerterProps } from "./Alerter";
export type {
  AlerterItem,
  AlertComponentProps,
  ConfirmComponentProps,
  PromptComponentProps,
} from "@wondesign/alert";

export { Alert } from "./Alert";
export { Confirm } from "./Confirm";
export { showAlert, showConfirm } from "./api";
export { showPrompt } from "@wondesign/alert"; // will switch soon
export type {
  AlertItem,
  AlertOptions,
  ConfirmItem,
  ConfirmOptions,
} from "./types";

export { AlertProvider } from "@wondesign/headless/Alert";
export type { AlertProps } from "@wondesign/headless/Alert";
export { useAlert } from "@wondesign/headless/Alert";

export { AlertBackdrop } from "./Backdrop";
export type { AlertBackdropProps } from "./Backdrop";

export { AlertContent } from "./Content";
export type { AlertContentProps } from "./Content";

export { AlertTitle } from "./Title";
export type { AlertTitleProps } from "./Title";

export { AlertMessage } from "./Message";
export type { AlertMessageProps } from "./Message";

export { AlertClose } from "./Close";
export type { AlertCloseProps } from "./Close";

export {
  addAlert,
  addConfirm,
  addPrompt,
  clearAlerts,
  useAlertStore,
} from "@wondesign/alert/store";

export type {
  UseAlertStoreResult,
  AlertRecord,
  AlertType,
} from "@wondesign/alert/store";
