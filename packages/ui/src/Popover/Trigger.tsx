import {
  PopoverTrigger as Trigger,
  type PopoverTriggerProps as Props,
} from "@wondesign/headless/Popover";

import { Pressable } from "@/Pressable/Pressable";

export type PopoverTriggerProps = Props;

export function PopoverTrigger({
  children,
  asChild = false,
  ...rest
}: Readonly<PopoverTriggerProps>) {
  return (
    <Trigger {...rest} asChild>
      {asChild ? children : <Pressable>{children}</Pressable>}
    </Trigger>
  );
}
