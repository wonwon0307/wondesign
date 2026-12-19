import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

const group = style(
  layered({
    display: "inline-flex",
    alignItems: "center",
    gap: tokens.spacing.xs,
  }),
);

const keyboard = recipe({
  base: layered({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: tokens.typography.lineHeight.single,
    fontWeight: tokens.typography.fontWeight.medium,
    fontFamily: tokens.typography.fontFamily.code,
    color: tokens.colors.text,
    backgroundColor: tokens.colors.backgroundMuted,
    border: `1px solid ${tokens.colors.borderMuted}`,
    borderRadius: tokens.radius.sm,
    boxShadow: tokens.elevation.lv2,
  }),
  variants: {
    size: {
      small: layered({
        fontSize: tokens.typography.fontSize.sm,
        padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
      }),
      medium: layered({
        fontSize: tokens.typography.fontSize.md,
        padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
      }),
      large: layered({
        fontSize: tokens.typography.fontSize.lg,
        padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
      }),
    },
  },
});

export const styles = { group, keyboard };
