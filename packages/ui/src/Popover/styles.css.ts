import { keyframes } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  contentX: "--wondesign-popover-content-x",
  contentY: "--wondesign-popover-content-y",
  arrowX: "--wondesign-popover-arrow-x",
  arrowY: "--wondesign-popover-arrow-y",
};

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const fadeOut = keyframes({
  from: { opacity: 1 },
  to: { opacity: 0 },
});

const content = recipe({
  base: layered({
    position: "fixed",
    left: 0,
    top: 0,
    selectors: { "&[hidden]": { display: "none !important" } },
    transform: `translate3d(var(${vars.contentX}), var(${vars.contentY}), 0)`,
    zIndex: tokens.zIndex.popover,
  }),
  variants: {
    isPositioned: {
      true: layered({ visibility: "visible" }),
      false: layered({ visibility: "hidden" }),
    },
    reset: {
      true: {},
      false: layered({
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
        selectors: {
          "&[data-state='open']": {
            animation: `${fadeIn} 0.3s ease`,
            "@media": {
              [mediaQueries.reducedMotion]: {
                animation: "none",
              },
            },
          },
          "&[data-state='closed']": {
            animation: `${fadeOut} 0.3s ease forwards`,
            "@media": {
              [mediaQueries.reducedMotion]: {
                animation: "none",
              },
            },
          },
        },
      }),
    },
  },
});

const arrow = recipe({
  base: layered({
    position: "absolute",
    top: 0,
    left: 0,
    transform: `translate3d(var(${vars.arrowX}), var(${vars.arrowY}), 0)`,
  }),
  variants: {
    defaultArrow: {
      true: layered({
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
      }),
    },
  },
});

export const styles = { content, arrow };
