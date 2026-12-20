import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

const toast = recipe({
  base: layered({
    zIndex: tokens.zIndex.toast,
    selectors: {
      "&[hidden]": {
        display: "none !important",
      },
    },
  }),
  variants: {
    reset: {
      true: {},
      false: layered({
        display: "inline-flex",
        padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
        gap: tokens.spacing.lg,
        width: "24rem",
        maxWidth: `calc(100vw - 2 * ${tokens.spacing.layoutSmall})`,
        backgroundColor: tokens.colors.surface,
        borderRadius: tokens.radius.md,
        boxShadow: tokens.elevation.lv1,
      }),
    },
  },
});

export const styles = { toast };
