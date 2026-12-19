import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  maxNumLines: "--wondesign-title-max-num-lines",
};

const title = recipe({
  base: layered({
    margin: 0,
    lineHeight: tokens.typography.lineHeight.title,
    fontFamily: tokens.typography.fontFamily.normal,
    overflowWrap: "anywhere",
    textOverflow: "ellipsis",
    textWrap: "balance",
  }),
  variants: {
    size: {
      small: layered({ fontSize: tokens.typography.fontSize.lg }),
      medium: layered({ fontSize: tokens.typography.fontSize.xl }),
      large: layered({ fontSize: tokens.typography.fontSize["2xl"] }),
    },
    weight: {
      medium: layered({ fontWeight: tokens.typography.fontWeight.medium }),
      semibold: layered({ fontWeight: tokens.typography.fontWeight.semibold }),
      bold: layered({ fontWeight: tokens.typography.fontWeight.bold }),
    },
    tone: {
      default: layered({ color: tokens.colors.text }),
      primary: layered({ color: tokens.colors.primary }),
      inverted: layered({ color: tokens.colors.textInverted }),
      error: layered({ color: tokens.colors.error }),
      warning: layered({ color: tokens.colors.warning }),
      success: layered({ color: tokens.colors.success }),
    },
    clamped: {
      true: layered({
        display: "-webkit-box",
        minWidth: 0,
        WebkitBoxOrient: "vertical",
        WebkitLineClamp: `var(${vars.maxNumLines})`,
        overflow: "hidden",
      }),
    },
  },
});

export const styles = { title };
