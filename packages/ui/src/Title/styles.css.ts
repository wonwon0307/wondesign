import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

export const vars = {
  maxNumLines: "--wondesign-title-max-num-lines",
};

const title = recipe({
  base: {
    margin: 0,
    lineHeight: tokens.typography.lineHeight.title,
    fontFamily: tokens.typography.fontFamily.normal,
  },
  variants: {
    size: {
      small: { fontSize: tokens.typography.fontSize.lg },
      medium: { fontSize: tokens.typography.fontSize.xl },
      large: { fontSize: tokens.typography.fontSize["2xl"] },
    },
    weight: {
      medium: { fontWeight: tokens.typography.fontWeight.medium },
      semibold: { fontWeight: tokens.typography.fontWeight.semibold },
      bold: { fontWeight: tokens.typography.fontWeight.bold },
    },
    tone: {
      default: { color: tokens.colors.text },
      primary: { color: tokens.colors.primary },
      inverted: { color: tokens.colors.textInverted },
      error: { color: tokens.colors.error },
      warning: { color: tokens.colors.warning },
      success: { color: tokens.colors.success },
    },
    clamped: {
      true: {
        display: "-webkit-box",
        minWidth: 0,
        WebkitBoxOrient: "vertical",
        WebkitLineClamp: `var(${vars.maxNumLines})`,
        overflow: "hidden",
        overflowWrap: "anywhere",
        textOverflow: "ellipsis",
        textWrap: "balance",
      },
    },
  },
});

export const styles = { title };
