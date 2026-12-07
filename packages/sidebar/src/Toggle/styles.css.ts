import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

export const vars = {
  contentX: "--wondesign-sidebar-tooltip-x",
  contentY: "--wondesign-sidebar-tooltip-y",
  arrowX: "--wondesign-sidebar-arrow-x",
  arrowY: "--wondesign-sidebar-arrow-y",
};

const toggle = recipe({
  base: {
    cursor: "pointer",
  },
  variants: {
    reset: {
      true: {},
      false: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: tokens.spacing.md,
        position: "relative",
        borderRadius: tokens.radius.md,
        color: tokens.colors.textMuted,
        transition: "background-color 0.3s ease, color 0.3s ease",
        selectors: {
          "&:hover": {
            backgroundColor: tokens.colors.backgroundHighlight,
            color: tokens.colors.text,
          },
        },
        "@media": {
          [mediaQueries.reducedMotion]: {
            transition: "none",
          },
        },
      },
    },
  },
});

const sidebarIcon = style({
  display: "flex",
  transition: "opacity 0.15s ease",
  opacity: tokens.opacity.normal,
  selectors: {
    [`${toggle.classNames.base}:hover &`]: { opacity: tokens.opacity.hide },
  },
  "@media": {
    [mediaQueries.reducedMotion]: {
      transition: "none",
    },
  },
});

const arrowIcon = style({
  position: "absolute",
  display: "flex",
  opacity: tokens.opacity.hide,
  transition: "opacity 0.15s ease, transform 0.2s ease",
  selectors: {
    [`${toggle.classNames.base}:hover &`]: { opacity: tokens.opacity.normal },
    [`${toggle.classNames.base}[data-side="left"][data-open="true"] &`]: {
      transform: "scaleX(-1)",
    },
    [`${toggle.classNames.base}[data-side="right"][data-open="false"] &`]: {
      transform: "scaleX(-1)",
    },
  },
  "@media": {
    [mediaQueries.reducedMotion]: {
      transition: "none",
    },
  },
});

const tooltip = recipe({
  base: {
    display: "inline-flex",
    padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
    width: "max-content",
    position: "fixed",
    left: 0,
    top: 0,
    textAlign: "center",
    fontSize: tokens.typography.fontSize.bodySmall,
    color: tokens.colors.textInverted,
    backgroundColor: tokens.colors.backgroundInverted,
    border: `1px solid ${tokens.colors.borderInverted}`,
    borderRadius: tokens.radius.sm,
    transform: `translate3d(var(${vars.contentX}), var(${vars.contentY}), 0)`,
    selectors: { "&[data-state='closed']": { display: "none" } },
    zIndex: tokens.zIndex.tooltip,
  },
  variants: {
    isPositioned: {
      true: { visibility: "visible" },
      false: { visibility: "hidden" },
    },
  },
});

const arrow = style({
  width: 8,
  height: 8,
  position: "absolute",
  top: 0,
  left: 0,
  transform: `translate3d(var(${vars.arrowX}), var(${vars.arrowY}), 0)`,
  backgroundColor: "inherit",
  borderTop: `1px solid ${tokens.colors.borderInverted}`,
  borderLeft: `1px solid ${tokens.colors.borderInverted}`,
  selectors: {
    "&[data-placement='left']": {
      transform: `translate3d(var(${vars.arrowX}), var(${vars.arrowY}), 0) rotate(135deg)`,
    },
    "&[data-placement='right']": {
      transform: `translate3d(var(${vars.arrowX}), var(${vars.arrowY}), 0) rotate(315deg)`,
    },
  },
});

export const styles = { toggle, sidebarIcon, arrowIcon, tooltip, arrow };
