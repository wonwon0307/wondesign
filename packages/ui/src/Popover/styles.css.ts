import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

export const vars = {
  contentX: "--wondesign-popover-content-x",
  contentY: "--wondesign-popover-content-y",
  arrowX: "--wondesign-popover-arrow-x",
  arrowY: "--wondesign-popover-arrow-y",
};

const content = recipe({
  base: {
    position: "fixed",
    left: 0,
    top: 0,
    selectors: { "&[hidden]": { display: "none" } },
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
    reset: {
      true: {},
      false: {
        display: "flex",
        flexDirection: "column",
        padding: `${tokens.spacing.lg} ${tokens.spacing.xl}`,
        gap: tokens.spacing.lg,
        minWidth: "240px",
        backgroundColor: tokens.colors.surface,
        outline: `1px solid ${tokens.colors.border}`,
        outlineOffset: `-1px`,
        boxShadow: tokens.elevation.lv2,
        borderRadius: tokens.radius.md,
      },
    },
  },
});

const title = recipe({
  base: {
    selectors: {
      "&&": {
        margin: 0,
        marginTop: tokens.spacing.sm,
        fontWeight: tokens.typography.fontWeight.semibold,
      },
    },
  },
  variants: {
    size: {
      small: {
        selectors: {
          "&&": { fontSize: tokens.typography.fontSize.bodyLarge },
        },
      },
      medium: {
        selectors: {
          "&&": { fontSize: tokens.typography.fontSize.bodyExtraLarge },
        },
      },
      large: {
        selectors: {
          "&&": { fontSize: tokens.typography.fontSize.headingSmall },
        },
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

export const styles = { content, title, arrow };
