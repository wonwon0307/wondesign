import {
  AlertTitle as Title,
  type AlertTitleProps as Props,
} from "@wondesign/headless/Alert";

import { Heading } from "@/Heading/Heading";

export interface AlertTitleProps extends Props {
  level?: 2 | 3 | 4 | 5 | 6;
  size?: "smaller" | "normal" | "larger";
}

export function AlertTitle({
  children,
  level = 3,
  size = "normal",
  asChild = false,
  ...rest
}: Readonly<AlertTitleProps>) {
  return (
    <Title {...rest} asChild>
      {asChild ? (
        children
      ) : (
        <Heading level={level} size={size} maxNumLines={1}>
          {children}
        </Heading>
      )}
    </Title>
  );
}
