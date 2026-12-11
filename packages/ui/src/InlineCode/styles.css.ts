import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

const inlineCode = recipe({
  base: {
    display: "inline",
    fontWeight: tokens.typography.fontWeight.medium,
    fontFamily: tokens.typography.fontFamily.code,
    lineHeight: tokens.typography.lineHeight.single,
    color: "inherit",
    backgroundColor: tokens.colors.backgroundMuted,
    borderRadius: tokens.radius.sm,
    boxShadow: tokens.elevation.lv1,
    overflowWrap: "anywhere",
    boxDecorationBreak: "clone",
    WebkitBoxDecorationBreak: "clone",
  },
  variants: {
    size: {
      small: {
        padding: `${tokens.spacing.xs} ${tokens.spacing.xs} 0 ${tokens.spacing.xs}`,
        fontSize: tokens.typography.fontSize.bodyExtraSmall,
      },
      medium: {
        padding: `${tokens.spacing.xs} ${tokens.spacing.sm} 0 ${tokens.spacing.sm}`,
        fontSize: tokens.typography.fontSize.bodySmall,
      },
      large: {
        padding: `${tokens.spacing.xs} ${tokens.spacing.md} 0 ${tokens.spacing.md}`,
        fontSize: tokens.typography.fontSize.bodyMedium,
      },
    },
  },
});

export const styles = { inlineCode };
