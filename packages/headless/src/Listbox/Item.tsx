import { useContext, useId } from "react";

import { AsChild } from "@/AsChild/AsChild";
import { ContentContext, useListboxInternal } from "./contexts/listbox";

export interface ListboxItemProps<T> extends Omit<
  React.ComponentProps<"div">,
  "children" | "role" | "id"
> {
  children: React.ReactNode;
  asChild?: boolean;
  option: T;
  isDisabled?: boolean;
}

export function ListboxItem<T>({
  children,
  asChild = false,
  option,
  isDisabled: itemDisabled = false,
  onClick,
  onPointerMove,
  ...rest
}: Readonly<ListboxItemProps<T>>) {
  const id = useId();
  const {
    isSelected,
    select,
    isDisabled: listDisabled,
    isReadOnly,
    activeId,
    setActiveId,
    scopeKey,
  } = useListboxInternal();
  const isInsideContent = useContext(ContentContext) === scopeKey;

  if (!isInsideContent) {
    throw new Error(
      "[WonDesign Headless] ListboxItem must be used inside a ListboxContent.",
    );
  }

  const isDisabled = itemDisabled || listDisabled;
  const isActive = !isDisabled && activeId === id;

  const Component = asChild ? AsChild : "div";

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(e);

    if (!isDisabled && !isReadOnly && !e.defaultPrevented) {
      select(option);
    }

    if (!isDisabled && !e.defaultPrevented) {
      setActiveId(id);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);

    if (!isDisabled && !e.defaultPrevented) {
      setActiveId(id);
    }
  };

  return (
    <Component
      {...rest}
      id={id}
      role="option"
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      aria-selected={isSelected(option)}
      aria-disabled={isDisabled || undefined}
      data-selected={isSelected(option) || undefined}
      data-active={isActive || undefined}
      data-disabled={isDisabled || undefined}
    >
      {children}
    </Component>
  );
}
