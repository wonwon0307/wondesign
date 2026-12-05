import {
  PopoverTrigger as Trigger,
  type PopoverTriggerProps as Props,
} from "@wondesign/headless/Popover";

import { Pressable } from "@/Pressable/Pressable";

export interface PopoverTriggerProps extends Props {
  reset?: boolean;
}

export function PopoverTrigger({
  children,
  asChild = false,
  reset = false,
  ...rest
}: Readonly<PopoverTriggerProps>) {
  return (
    <Trigger {...rest} asChild={!reset || asChild}>
      {reset ? children : <Pressable>{children}</Pressable>}
    </Trigger>
  );
}
