// API Options
export interface AlertOptions {
  closeLabel?: string;
}

export interface ConfirmOptions {
  confirmLabel?: string;
  cancelLabel?: string;
}

export interface PromptOptions {
  confirmLabel?: string;
  cancelLabel?: string;
  defaultValue?: string;
  placeholder?: string;
}

export interface AlertItem {
  type: "alert";
  id: number;
  isOpen: boolean;
  title: string;
  message: string;
  closeLabel: string;
  dismiss: () => void;
  remove: () => void;
}

export interface ConfirmItem {
  type: "confirm";
  id: number;
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  dismiss: (result?: boolean) => void;
  remove: (result?: boolean) => void;
}

export interface PromptItem {
  type: "prompt";
  id: number;
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  defaultValue?: string;
  placeholder?: string;
  dismiss: (result?: string | null) => void;
  remove: (result?: string | null) => void;
}

export type AlerterItem = AlertItem | ConfirmItem | PromptItem;

export interface AlertComponentProps<T extends AlertItem = AlertItem> {
  alert: T;
}

export interface ConfirmComponentProps<T extends ConfirmItem = ConfirmItem> {
  confirm: T;
}

export interface PromptComponentProps<T extends PromptItem = PromptItem> {
  prompt: T;
}
