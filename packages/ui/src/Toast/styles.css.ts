import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

const toast = recipe({
  base: {
    zIndex: tokens.zIndex.toast,
  },
  variants: {
    reset: {
      true: {},
      false: {
        display: "inline-flex",
        padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
        gap: tokens.spacing.lg,
        width: "24rem",
        backgroundColor: tokens.colors.surface,
        borderRadius: tokens.radius.md,
        boxShadow: tokens.elevation.lv1,
        selectors: {
          "&[hidden]": {
            display: "none",
          },
        },
      },
    },
  },
});

export const styles = { toast };
