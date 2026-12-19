import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

const link = recipe({
  base: layered({
    font: "inherit",
    fontWeight: tokens.typography.fontWeight.medium,
    selectors: {
      "&[data-disabled]": {
        opacity: tokens.opacity.disabled,
      },
    },
  }),
  variants: {
    underline: {
      hover: layered({
        "@media": {
          [mediaQueries.hoverable]: {
            selectors: {
              "&:not([data-disabled]):hover": {
                textDecoration: "underline",
              },
            },
          },
        },
      }),
      always: layered({
        textDecoration: "underline",
      }),
      none: {},
    },
    appearance: {
      default: layered({ color: "light-dark(#0B57D0, #8AB4F8)" }),
      primary: layered({ color: tokens.colors.primary }),
      muted: layered({ color: tokens.colors.textMuted }),
      inherit: layered({ color: "inherit" }),
    },
  },
});

export const styles = { link };
