import { useMemo } from "react";

import { AsChild } from "@/AsChild/AsChild";
import { mergeRef } from "@/utils";
import { ContentContext, useListboxInternal } from "./contexts/listbox";

export interface ListboxContentProps extends Omit<
  React.ComponentProps<"div">,
  | "children"
  | "role"
  | "tabIndex"
  | "aria-activedescendant"
  | "aria-multiselectable"
  | "aria-disabled"
  | "aria-invalid"
  | "aria-readonly"
  | "aria-required"
> {
  children: React.ReactNode;
  asChild?: boolean;
  loop?: boolean;
}

const ITEM_SELECTOR = '[role="option"]:not([aria-disabled="true"])';
const SELECTED_ITEM_SELECTOR = `${ITEM_SELECTOR}[aria-selected="true"]`;

export function ListboxContent({
  children,
  asChild = false,
  loop = false,
  ref,
  id,
  onFocus,
  onBlur,
  onKeyDown,
  onPointerLeave,
  "aria-describedby": ariaDescribedBy,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...rest
}: Readonly<ListboxContentProps>) {
  const {
    multiple,
    isDisabled,
    isInvalid,
    isReadOnly,
    isRequired,
    contentId,
    labelId,
    descriptionId,
    errorId,
    activeId,
    setActiveId,
    listRef,
    scopeKey,
  } = useListboxInternal();
  const mergedRef = useMemo(() => mergeRef(listRef, ref), [listRef, ref]);

  const getItems = (list: HTMLElement) =>
    Array.from(list.querySelectorAll<HTMLElement>(ITEM_SELECTOR));

  const activate = (el: HTMLElement | undefined) => {
    if (!el) return;

    setActiveId(el.id);
    el.scrollIntoView({ block: "nearest" });
  };

  const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    onFocus?.(e);

    const activeEl = activeId ? document.getElementById(activeId) : null;

    // if the active element is already a valid item, do nothing
    if (activeEl?.matches(ITEM_SELECTOR)) return;

    const selectedItem = e.currentTarget.querySelector<HTMLElement>(
      SELECTED_ITEM_SELECTOR,
    );
    // selected item, or first item
    activate(selectedItem ?? getItems(e.currentTarget)[0]);
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    onBlur?.(e);

    if (document.activeElement !== listRef.current) {
      setActiveId(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);

    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;

    const items = getItems(e.currentTarget);
    const index = items.findIndex((el) => el.id === activeId);
    const last = items.length - 1;

    switch (e.key) {
      case "ArrowDown": {
        const nextIfLast = loop ? 0 : last;
        const nextIndex = index < last ? index + 1 : nextIfLast;
        activate(items[nextIndex]);
        break;
      }
      case "ArrowUp": {
        const prevIfFirst = loop ? last : 0;
        const prevIndex = index > 0 ? index - 1 : prevIfFirst;
        activate(items[prevIndex]);
        break;
      }
      case "Home": {
        activate(items[0]);
        break;
      }
      case "End": {
        activate(items[last]);
        break;
      }
      case "Enter":
      case " ":
        items[index]?.click();
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);

    if (document.activeElement !== listRef.current) {
      setActiveId(null);
    }
  };

  const Component = asChild ? AsChild : "div";
  const finalAriaActiveDescendant = isDisabled
    ? undefined
    : (activeId ?? undefined);
  const finalAriaDescribedBy =
    [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") ||
    undefined;
  const finalAriaLabelledBy =
    ariaLabelledBy || (ariaLabel ? undefined : labelId);

  return (
    <ContentContext.Provider value={scopeKey}>
      <Component
        {...rest}
        ref={mergedRef}
        id={id ?? contentId}
        role="listbox"
        tabIndex={isDisabled ? -1 : 0}
        aria-activedescendant={finalAriaActiveDescendant}
        aria-describedby={finalAriaDescribedBy || undefined}
        aria-label={ariaLabel}
        aria-labelledby={finalAriaLabelledBy}
        aria-multiselectable={multiple || undefined}
        aria-disabled={isDisabled || undefined}
        aria-invalid={isInvalid || undefined}
        aria-readonly={isReadOnly || undefined}
        aria-required={isRequired || undefined}
        onFocus={isDisabled ? onFocus : handleFocus}
        onBlur={isDisabled ? onBlur : handleBlur}
        onKeyDown={isDisabled ? onKeyDown : handleKeyDown}
        onPointerLeave={isDisabled ? onPointerLeave : handlePointerLeave}
        data-disabled={isDisabled || undefined}
        data-invalid={isInvalid || undefined}
        data-readonly={isReadOnly || undefined}
        data-required={isRequired || undefined}
      >
        {children}
      </Component>
    </ContentContext.Provider>
  );
}
