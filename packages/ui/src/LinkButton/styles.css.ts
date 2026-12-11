import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

const link = recipe({
  base: {
    fontWeight: tokens.typography.fontWeight.medium,
    whiteSpace: "nowrap",
    selectors: {
      "&[data-disabled]": {
        opacity: tokens.opacity.disabled,
      },
      "&[data-loading]": {
        opacity: tokens.opacity.pending,
      },
    },
  },
  variants: {
    underline: {
      hover: {
        "@media": {
          [mediaQueries.hoverable]: {
            selectors: {
              "&:not([data-disabled], [data-loading]):hover": {
                textDecoration: "underline",
              },
            },
          },
        },
      },
      always: {
        textDecoration: "underline",
      },
      none: {},
    },
    appearance: {
      default: { color: "light-dark(#0B57D0, #8AB4F8)" },
      primary: { color: tokens.colors.primary },
      muted: { color: tokens.colors.textMuted },
      inherit: { color: "inherit" },
    },
  },
});

export const styles = { link };
