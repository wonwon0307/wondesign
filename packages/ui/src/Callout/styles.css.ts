import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { colorWithFade, tokens } from "@wondesign/tokens";

const callout = recipe({
  base: {
    display: "grid",
    gridTemplateColumns: "auto 1fr auto",
    alignItems: "center",
    padding: tokens.spacing.xl,
    borderRadius: tokens.radius.md,
  },
  variants: {
    variant: {
      info: {
        backgroundColor: colorWithFade(tokens.colors.text, 0.15),
      },
      warning: {
        backgroundColor: colorWithFade(tokens.colors.warning, 0.15),
      },
      error: {
        backgroundColor: colorWithFade(tokens.colors.error, 0.15),
      },
      success: {
        backgroundColor: colorWithFade(tokens.colors.success, 0.15),
      },
    },
    hasTitle: {
      true: {
        gridTemplateAreas: `"icon title actions" ". message message"`,
        gap: `${tokens.spacing.lg} ${tokens.spacing.xl}`,
      },
      false: {
        gridTemplateAreas: `"icon message actions"`,
        gap: `0 ${tokens.spacing.xl}`,
      },
    },
  },
});

const icon = recipe({
  base: {
    gridArea: "icon",
    display: "flex",
    alignItems: "center",
    height: "1lh",
  },
  variants: {
    variant: {
      info: {
        color: tokens.colors.text,
      },
      warning: {
        color: tokens.colors.warning,
      },
      error: {
        color: tokens.colors.error,
      },
      success: {
        color: tokens.colors.success,
      },
    },
    size: {
      small: { fontSize: tokens.typography.fontSize.md },
      medium: { fontSize: tokens.typography.fontSize.lg },
      large: { fontSize: tokens.typography.fontSize.xl },
    },
  },
});

const title = style({
  gridArea: "title",
});

const description = style({
  gridArea: "message",
  minWidth: 0,
});

const actions = style({
  gridArea: "actions",
});

export const styles = { callout, icon, title, description, actions };
