import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

const nav = recipe({
  base: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflowY: "auto",
  },
  variants: {
    reset: {
      true: {},
      false: {
        padding: `0 ${tokens.spacing.sm}`,
        gap: tokens.spacing.md,
        scrollbarWidth: "thin",
        scrollbarColor: `${tokens.colors.border} transparent`,
        scrollbarGutter: "auto",
        WebkitOverflowScrolling: "touch",
      },
    },
  },
});

export const styles = { nav };
