import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

const content = style({
  padding: 0,
  paddingTop: tokens.spacing.lg,
});

const header = recipe({
  base: {
    display: "flex",
    padding: `0 ${tokens.spacing.xl}`,
    paddingTop: tokens.spacing.md,
    gap: tokens.spacing.md,
  },
  variants: {
    centralize: {
      true: {
        flexDirection: "column",
        alignItems: "center",
      },
      false: {
        flexDirection: "row",
      },
    },
  },
});

const description = style({
  padding: `0 ${tokens.spacing.xl}`,
});

const buttons = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    marginTop: tokens.spacing.lg,
    padding: `${tokens.spacing.md} ${tokens.spacing.xl}`,
    gap: tokens.spacing.md,
    borderTop: `1px solid ${tokens.colors.border}`,
    borderBottomLeftRadius: "inherit",
    borderBottomRightRadius: "inherit",
  },
  variants: {
    centralize: {
      true: {
        width: "100%",
      },
      false: {
        justifyContent: "flex-end",
      },
    },
  },
});

export const styles = { content, header, description, buttons };
