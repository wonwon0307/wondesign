import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

export const vars = {
  maxNumLines: "--wondesign-heading-max-num-lines",
};

const heading = recipe({
  base: {
    margin: `${tokens.spacing.lg} 0`,
    lineHeight: tokens.typography.lineHeight.heading,
    fontFamily: tokens.typography.fontFamily.normal,
    overflowWrap: "anywhere",
    textWrap: "balance",
  },
  variants: {
    size: {
      large: {
        fontSize: tokens.typography.fontSize["4xl"],
      },
      medium: {
        fontSize: tokens.typography.fontSize["3xl"],
      },
      small: {
        fontSize: tokens.typography.fontSize["2xl"],
      },
    },
    weight: {
      semibold: { fontWeight: tokens.typography.fontWeight.semibold },
      bold: { fontWeight: tokens.typography.fontWeight.bold },
    },
    tone: {
      default: {
        color: tokens.colors.text,
      },
      primary: {
        color: tokens.colors.primary,
      },
      inverted: {
        color: tokens.colors.textInverted,
      },
    },
    clamped: {
      true: {
        display: "-webkit-box",
        minWidth: 0,
        WebkitBoxOrient: "vertical",
        WebkitLineClamp: `var(${vars.maxNumLines})`,
        overflow: "hidden",
        textOverflow: "ellipsis",
      },
    },
  },
});

export const styles = { heading };
