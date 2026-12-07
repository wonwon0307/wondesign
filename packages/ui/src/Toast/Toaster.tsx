import {
  Toaster as Component,
  type ToasterProps as Props,
} from "@wondesign/toast";

import { Toast } from "./Toast";
import type { ToastItem } from "./types";

export type ToasterProps = Props<ToastItem>;

export function Toaster({
  ToastComponent = Toast,
  ...rest
}: Readonly<ToasterProps>) {
  return <Component {...rest} ToastComponent={ToastComponent} />;
}
