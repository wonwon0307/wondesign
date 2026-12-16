import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

const header = recipe({
  base: {
    display: "flex",
    padding: `0 ${tokens.spacing.xl}`,
  },
  variants: {
    centralize: {
      true: {
        flexDirection: "column",
        alignItems: "center",
        paddingTop: tokens.spacing.xl,
      },
      false: {
        flexDirection: "row",
        paddingTop: tokens.spacing.md,
        gap: tokens.spacing.md,
      },
    },
  },
});

const icon = recipe({
  base: {},
  variants: {
    variant: {
      primary: {
        color: tokens.colors.primary,
      },
      secondary: {
        color: tokens.colors.text,
      },
      destructive: {
        color: tokens.colors.error,
      },
    },
  },
});

const buttons = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    marginTop: tokens.spacing.lg,
    padding: `${tokens.spacing.md} ${tokens.spacing.xl}`,
    gap: tokens.spacing.md,
    borderTop: `1px solid ${tokens.colors.borderMuted}`,
    borderBottomLeftRadius: "inherit",
    borderBottomRightRadius: "inherit",
    backgroundColor: tokens.colors.backgroundMuted,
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

export const styles = { header, icon, buttons };
