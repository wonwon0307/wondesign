import {
  TooltipTrigger as Trigger,
  type TooltipTriggerProps as Props,
} from "@wondesign/headless/Tooltip";

import { Pressable } from "@/Pressable/Pressable";

export type TooltipTriggerProps = Props;

export function TooltipTrigger({
  children,
  asChild = false,
  ...rest
}: Readonly<TooltipTriggerProps>) {
  return (
    <Trigger {...rest} asChild>
      {asChild ? children : <Pressable>{children}</Pressable>}
    </Trigger>
  );
}
