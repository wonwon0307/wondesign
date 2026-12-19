import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  maxWidth: "--wondesign-description-max-width",
  maxNumLines: "--wondesign-description-max-num-lines",
};

const description = recipe({
  base: layered({
    maxWidth: `var(${vars.maxWidth})`,
    lineHeight: tokens.typography.lineHeight.body,
    fontWeight: tokens.typography.fontWeight.regular,
    fontFamily: tokens.typography.fontFamily.normal,
  }),
  variants: {
    size: {
      small: layered({ fontSize: tokens.typography.fontSize.xs }),
      medium: layered({ fontSize: tokens.typography.fontSize.sm }),
      large: layered({ fontSize: tokens.typography.fontSize.md }),
    },
    clamped: {
      true: layered({
        display: "-webkit-box",
        minWidth: 0,
        WebkitBoxOrient: "vertical",
        WebkitLineClamp: `var(${vars.maxNumLines})`,
        overflow: "hidden",
        overflowWrap: "anywhere",
        textOverflow: "ellipsis",
      }),
    },
    tone: {
      default: layered({ color: tokens.colors.text }),
      muted: layered({ color: tokens.colors.textMuted }),
      inverted: layered({ color: tokens.colors.textInverted }),
      error: layered({ color: tokens.colors.error }),
      success: layered({ color: tokens.colors.success }),
    },
    wrap: {
      balance: layered({ textWrap: "balance" }),
      pretty: layered({ textWrap: "pretty" }),
    },
  },
});

export const styles = { description };
