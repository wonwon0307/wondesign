import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

const inlineCode = recipe({
  base: layered({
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
  }),
  variants: {
    size: {
      small: layered({
        padding: `${tokens.spacing.xs} ${tokens.spacing.xs} 0 ${tokens.spacing.xs}`,
        fontSize: tokens.typography.fontSize.xs,
      }),
      medium: layered({
        padding: `${tokens.spacing.xs} ${tokens.spacing.sm} 0 ${tokens.spacing.sm}`,
        fontSize: tokens.typography.fontSize.sm,
      }),
      large: layered({
        padding: `${tokens.spacing.xs} ${tokens.spacing.md} 0 ${tokens.spacing.md}`,
        fontSize: tokens.typography.fontSize.md,
      }),
    },
  },
});

export const styles = { inlineCode };
