import {
  AlertTrigger as Trigger,
  type AlertTriggerProps as Props,
} from "@wondesign/headless/Alert";

import { Pressable } from "@/Pressable/Pressable";

export type AlertTriggerProps = Props;

export function AlertTrigger({
  children,
  asChild = false,
  ...rest
}: Readonly<AlertTriggerProps>) {
  return (
    <Trigger {...rest} asChild>
      {asChild ? children : <Pressable>{children}</Pressable>}
    </Trigger>
  );
}
