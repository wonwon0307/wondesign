import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

export const vars = {
  contentX: "--wondesign-tooltip-content-x",
  contentY: "--wondesign-tooltip-content-y",
  arrowX: "--wondesign-tooltip-arrow-x",
  arrowY: "--wondesign-tooltip-arrow-y",
};

const content = recipe({
  base: {
    position: "fixed",
    left: 0,
    top: 0,
    selectors: { "&[data-state='closed']": { display: "none" } },
    transform: `translate3d(var(${vars.contentX}), var(${vars.contentY}), 0)`,
    zIndex: tokens.zIndex.tooltip,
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
    reset: {
      true: {},
      false: {
        display: "inline-flex",
        padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
        gap: tokens.spacing.sm,
        width: "max-content",
        textAlign: "center",
        fontSize: tokens.typography.fontSize.bodySmall,
        color: tokens.colors.textInverted,
        backgroundColor: tokens.colors.backgroundInverted,
        border: `1px solid ${tokens.colors.borderInverted}`,
        borderRadius: tokens.radius.sm,
      },
    },
  },
});

const arrow = recipe({
  base: {
    position: "absolute",
    top: 0,
    left: 0,
    transform: `translate3d(var(${vars.arrowX}), var(${vars.arrowY}), 0)`,
    backgroundColor: "inherit",
  },
  variants: {
    defaultArrow: {
      true: {
        width: 8,
        height: 8,
        borderTop: `1px solid ${tokens.colors.borderInverted}`,
        borderLeft: `1px solid ${tokens.colors.borderInverted}`,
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

export const styles = { content, arrow };
