import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

const heading = recipe({
  base: {
    margin: `${tokens.spacing.lg} 0`,
    lineHeight: tokens.typography.lineHeight.heading,
    fontFamily: tokens.typography.fontFamily.normal,
    textWrap: "balance",
  },
  variants: {
    level: {
      1: {
        fontSize: tokens.typography.fontSize["4xl"],
        fontWeight: tokens.typography.fontWeight.bold,
      },
      2: {
        fontSize: tokens.typography.fontSize["3xl"],
        fontWeight: tokens.typography.fontWeight.bold,
      },
      3: {
        fontSize: tokens.typography.fontSize["2xl"],
        fontWeight: tokens.typography.fontWeight.bold,
      },
      4: {
        fontSize: tokens.typography.fontSize.xl,
        fontWeight: tokens.typography.fontWeight.semibold,
      },
      5: {
        fontSize: tokens.typography.fontSize.lg,
        fontWeight: tokens.typography.fontWeight.semibold,
      },
      6: {
        fontSize: tokens.typography.fontSize.md,
        fontWeight: tokens.typography.fontWeight.semibold,
      },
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
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
        minWidth: 0,
        overflowWrap: "anywhere",
        textOverflow: "ellipsis",
      },
    },
  },
});

export const styles = { heading };
