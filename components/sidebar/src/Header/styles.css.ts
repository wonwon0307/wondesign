import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

const header = recipe({
  base: {
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    gap: tokens.spacing.sm,
    padding: `${tokens.spacing.lg} ${tokens.spacing.sm}`,
    overflow: "hidden",
    position: "sticky",
    top: 0,
    zIndex: 1,
    backgroundColor: tokens.colors.background,
  },
  variants: {
    collapsed: {
      true: {
        justifyContent: "center",
      },
      false: {
        justifyContent: "flex-start",
      },
    },
  },
});

export const styles = { header };
