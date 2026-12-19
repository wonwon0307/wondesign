import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  maxNumLines: "--wondesign-heading-max-num-lines",
};

const heading = recipe({
  base: layered({
    margin: `${tokens.spacing.lg} 0`,
    lineHeight: tokens.typography.lineHeight.heading,
    fontFamily: tokens.typography.fontFamily.normal,
    overflowWrap: "anywhere",
    textWrap: "balance",
  }),
  variants: {
    size: {
      large: layered({ fontSize: tokens.typography.fontSize["4xl"] }),
      medium: layered({ fontSize: tokens.typography.fontSize["3xl"] }),
      small: layered({ fontSize: tokens.typography.fontSize["2xl"] }),
    },
    weight: {
      semibold: layered({ fontWeight: tokens.typography.fontWeight.semibold }),
      bold: layered({ fontWeight: tokens.typography.fontWeight.bold }),
    },
    tone: {
      default: layered({ color: tokens.colors.text }),
      primary: layered({ color: tokens.colors.primary }),
      inverted: layered({ color: tokens.colors.textInverted }),
    },
    clamped: {
      true: layered({
        display: "-webkit-box",
        minWidth: 0,
        WebkitBoxOrient: "vertical",
        WebkitLineClamp: `var(${vars.maxNumLines})`,
        overflow: "hidden",
        textOverflow: "ellipsis",
      }),
    },
  },
});

export const styles = { heading };
