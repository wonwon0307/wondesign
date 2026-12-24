import {
  CheckboxRoot as Root,
  type CheckboxRootProps as Props,
} from "@wondesign/headless/Checkbox";

import { Pressable } from "@/Pressable/Pressable";

export type CheckboxRootProps = Props;

export function CheckboxRoot({
  children,
  asChild = false,
  ...rest
}: Readonly<CheckboxRootProps>) {
  return (
    <Root {...rest} asChild>
      {asChild ? children : <Pressable>{children}</Pressable>}
    </Root>
  );
}
