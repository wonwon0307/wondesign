import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

export const vars = {
  maxWidth: "--wondesign-description-max-width",
  maxNumLines: "--wondesign-description-max-num-lines",
};

const description = recipe({
  base: {
    maxWidth: `var(${vars.maxWidth})`,
    lineHeight: tokens.typography.lineHeight.body,
    fontWeight: tokens.typography.fontWeight.regular,
    fontFamily: tokens.typography.fontFamily.normal,
  },
  variants: {
    size: {
      small: { fontSize: tokens.typography.fontSize.bodySmall },
      medium: { fontSize: tokens.typography.fontSize.bodyMedium },
      large: { fontSize: tokens.typography.fontSize.bodyLarge },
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
      },
    },
    tone: {
      default: { color: tokens.colors.text },
      muted: { color: tokens.colors.textMuted },
      inverted: { color: tokens.colors.textInverted },
      error: { color: tokens.colors.error },
      success: { color: tokens.colors.success },
    },
    wrap: {
      balance: { textWrap: "balance" },
      pretty: { textWrap: "pretty" },
    },
  },
});

export const styles = { description };
