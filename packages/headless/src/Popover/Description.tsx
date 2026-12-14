import { useContext, useId, useLayoutEffect } from "react";

import { AsChild } from "@/AsChild/AsChild";
import { ContentContext, usePopoverInternal } from "./contexts";

export interface PopoverDescriptionProps extends Omit<
  React.ComponentProps<"p">,
  "children" | "id"
> {
  children: React.ReactNode;
  asChild?: boolean;
}

export function PopoverDescription({
  children,
  asChild = false,
  ...rest
}: Readonly<PopoverDescriptionProps>) {
  const { setDescriptionId, scopeKey } = usePopoverInternal();
  const descriptionId = useId();
  const isInsideContent = useContext(ContentContext) === scopeKey;

  useLayoutEffect(() => {
    setDescriptionId(descriptionId);

    return () => setDescriptionId(undefined);
  }, [descriptionId, setDescriptionId]);

  if (!isInsideContent) {
    throw new Error(
      "[WonDesign Headless] PopoverDescription must be used inside a PopoverContent.",
    );
  }

  const Component = asChild ? AsChild : "p";

  return (
    <Component {...rest} id={descriptionId}>
      {children}
    </Component>
  );
}
