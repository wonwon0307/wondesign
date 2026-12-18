import { ToastArea } from "./Area";
import { ToastRoot } from "./Root";
import { ToastMessage } from "./Message";
import { ToastDescription } from "./Description";
import { ToastClose } from "./Close";

export const Toast = Object.assign(ToastRoot, {
  Area: ToastArea,
  Message: ToastMessage,
  Description: ToastDescription,
  Close: ToastClose,
});

export { useToast } from "./contexts";

export { ToastArea } from "./Area";
export { ToastRoot } from "./Root";
export { ToastMessage } from "./Message";
export { ToastDescription } from "./Description";
export { ToastClose } from "./Close";

export type { ToastAreaProps } from "./Area";
export type { ToastRootProps } from "./Root";
export type { ToastMessageProps } from "./Message";
export type { ToastDescriptionProps } from "./Description";
export type { ToastCloseProps } from "./Close";
