export type AlertType = "alert" | "confirm" | "prompt";

export type AlertRecord = {
  id: number;
  isOpen: boolean;
  title: string;
  message: string;
} & (
  | {
      type: "alert";
      dismiss: () => void;
      remove: () => void;
      closeLabel?: string;
    }
  | {
      type: "confirm";
      dismiss: (result?: boolean) => void;
      remove: (result?: boolean) => void;
      confirmLabel?: string;
      cancelLabel?: string;
    }
  | {
      type: "prompt";
      dismiss: (result?: string | null) => void;
      remove: (result?: string | null) => void;
      confirmLabel?: string;
      cancelLabel?: string;
      defaultValue?: string;
      placeholder?: string;
    }
);

export interface BaseAlertOptions {
  closeLabel?: string;
}

export interface BaseConfirmOptions {
  confirmLabel?: string;
  cancelLabel?: string;
}

export interface BasePromptOptions {
  confirmLabel?: string;
  cancelLabel?: string;
  defaultValue?: string;
  placeholder?: string;
}

export interface BaseAlertItem {
  type: "alert";
  id: number;
  isOpen: boolean;
  title: string;
  message: string;
  closeLabel: string;
  dismiss: () => void;
  remove: () => void;
}

export interface BaseConfirmItem {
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

export interface BasePromptItem {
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

export type BaseItem = BaseAlertItem | BaseConfirmItem | BasePromptItem;

export interface AlertComponentProps<T extends BaseAlertItem = BaseAlertItem> {
  alert: T;
}

export interface ConfirmComponentProps<
  T extends BaseConfirmItem = BaseConfirmItem,
> {
  confirm: T;
}

export interface PromptComponentProps<
  T extends BasePromptItem = BasePromptItem,
> {
  prompt: T;
}
