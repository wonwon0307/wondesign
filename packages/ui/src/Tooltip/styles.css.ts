import { keyframes } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  maxWidth: "--wondesign-tooltip-max-width",
  contentX: "--wondesign-tooltip-content-x",
  contentY: "--wondesign-tooltip-content-y",
  arrowX: "--wondesign-tooltip-arrow-x",
  arrowY: "--wondesign-tooltip-arrow-y",
};

const slide = "--wondesign-tooltip-slide";

const slideIn = keyframes({
  from: { opacity: 0, translate: `var(${slide})` },
  to: { opacity: 1, translate: "0 0" },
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
    zIndex: tokens.zIndex.tooltip,
  }),
  variants: {
    isPositioned: {
      true: layered({ visibility: "visible" }),
      false: layered({ visibility: "hidden" }),
    },
    reset: {
      true: {},
      false: layered({
        display: "inline-flex",
        padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
        gap: tokens.spacing.sm,
        width: "max-content",
        maxWidth: `var(${vars.maxWidth})`,
        textAlign: "center",
        fontSize: tokens.typography.fontSize.sm,
        color: tokens.colors.textInverted,
        backgroundColor: tokens.colors.backgroundInverted,
        outline: `1px solid ${tokens.colors.borderInverted}`,
        outlineOffset: `-1px`,
        borderRadius: tokens.radius.sm,
        selectors: {
          "&[data-placement='top']": { vars: { [slide]: "0 4px" } },
          "&[data-placement='bottom']": { vars: { [slide]: "0 -4px" } },
          "&[data-placement='left']": { vars: { [slide]: "4px 0" } },
          "&[data-placement='right']": { vars: { [slide]: "-4px 0" } },
          "&[data-state='open']": {
            animation: `${slideIn} 0.15s ease-out`,
            "@media": {
              [mediaQueries.reducedMotion]: {
                animation: "none",
              },
            },
          },
          "&[data-state='closed']": {
            animation: `${fadeOut} 0.1s ease-out forwards`,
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
      }),
    },
  },
});

export const styles = { content, arrow };
