import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

export const vars = {
  contentX: "--wondesign-popover-content-x",
  contentY: "--wondesign-popover-content-y",
  arrowX: "--wondesign-popover-arrow-x",
  arrowY: "--wondesign-popover-arrow-y",
};

const contentPosition = recipe({
  base: {
    position: "fixed",
    left: 0,
    top: 0,
    selectors: { "&[data-state='closed']": { display: "none" } },
    transform: `translate3d(var(${vars.contentX}), var(${vars.contentY}), 0)`,
    zIndex: tokens.zIndex.popover,
  },
  variants: {
    isPositioned: {
      true: {
        visibility: "visible",
      },
      false: {
        visibility: "hidden",
      },
    },
  },
});

const content = style({
  display: "flex",
  flexDirection: "column",
  padding: tokens.spacing.md,
  gap: tokens.spacing.md,
  backgroundColor: tokens.colors.surface,
  boxShadow: tokens.elevation.lv2,
  borderRadius: tokens.radius.md,
  border: `1px solid ${tokens.colors.border}`,
});

const arrow = recipe({
  base: {
    position: "absolute",
    top: 0,
    left: 0,
    transform: `translate3d(var(${vars.arrowX}), var(${vars.arrowY}), 0)`,
  },
  variants: {
    defaultArrow: {
      true: {
        width: 8,
        height: 8,
        backgroundColor: "inherit",
        borderTop: `1px solid ${tokens.colors.border}`,
        borderLeft: `1px solid ${tokens.colors.border}`,
        selectors: {
          "&[data-placement='bottom']": {
            transform: `translate3d(var(${vars.arrowX}), var(${vars.arrowY}), 0) rotate(45deg)`,
          },
          "&[data-placement='top']": {
            transform: `translate3d(var(${vars.arrowX}), var(${vars.arrowY}), 0) rotate(225deg)`,
          },
          "&[data-placement='left']": {
            transform: `translate3d(var(${vars.arrowX}), var(${vars.arrowY}), 0) rotate(135deg)`,
          },
          "&[data-placement='right']": {
            transform: `translate3d(var(${vars.arrowX}), var(${vars.arrowY}), 0) rotate(315deg)`,
          },
        },
      },
    },
  },
});

const button = style({
  cursor: "pointer",
});

export const styles = { contentPosition, content, arrow, button };
