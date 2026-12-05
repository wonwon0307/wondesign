import {
  TooltipTrigger as Trigger,
  type TooltipTriggerProps as Props,
} from "@wondesign/headless/Tooltip";

import { Pressable } from "@/Pressable/Pressable";

export interface TooltipTriggerProps extends Props {
  reset?: boolean;
}

export function TooltipTrigger({
  children,
  asChild = false,
  reset = false,
  ...rest
}: Readonly<TooltipTriggerProps>) {
  return (
    <Trigger {...rest} asChild={!reset || asChild}>
      {reset ? children : <Pressable>{children}</Pressable>}
    </Trigger>
  );
}
