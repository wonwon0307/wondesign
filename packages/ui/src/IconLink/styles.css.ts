import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  color: "--wondesign-icon-link-color",
};

const iconlink = recipe({
  base: layered({
    flexShrink: 0,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: tokens.spacing.sm,
    borderRadius: tokens.radius.sm,
    transition:
      "opacity 0.15s ease, background-color 0.15s ease, color 0.15s ease",
    selectors: {
      "&[data-disabled]": {
        opacity: tokens.opacity.disabled,
      },
    },
    "@media": {
      [mediaQueries.reducedMotion]: {
        transition: "none",
      },
    },
  }),
  variants: {
    appearance: {
      filled: layered({
        color: tokens.colors.onPrimary,
        backgroundColor: `var(${vars.color}, ${tokens.colors.primary})`,
        border: `1px solid var(${vars.color}, ${tokens.colors.primary})`,
        "@media": {
          [mediaQueries.hoverable]: {
            selectors: {
              "&:not([data-disabled]):hover": {
                opacity: tokens.opacity.hover,
              },
            },
          },
        },
      }),
      outlined: layered({
        color: `var(${vars.color}, ${tokens.colors.textMuted})`,
        backgroundColor: "transparent",
        border: `1px solid var(${vars.color}, ${tokens.colors.border})`,
        "@media": {
          [mediaQueries.hoverable]: {
            selectors: {
              "&:not([data-disabled]):hover": {
                backgroundColor: tokens.colors.backgroundHighlight,
              },
            },
          },
        },
      }),
      ghost: layered({
        color: `var(${vars.color}, ${tokens.colors.text})`,
        backgroundColor: "transparent",
        border: `1px solid transparent`,
        "@media": {
          [mediaQueries.hoverable]: {
            selectors: {
              "&:not([data-disabled]):hover": {
                backgroundColor: tokens.colors.backgroundHighlight,
              },
            },
          },
        },
      }),
    },
    rounded: {
      true: layered({
        borderRadius: tokens.radius.full,
      }),
    },
    spacious: {
      true: layered({
        padding: tokens.spacing.md,
      }),
    },
  },
});

export const styles = { iconlink };
