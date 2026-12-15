import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { colorWithFade, tokens } from "@wondesign/tokens";

const callout = recipe({
  base: {
    display: "grid",
    gridTemplateColumns: "auto 1fr auto",
    alignItems: "center",
    padding: tokens.spacing.xl,
    lineHeight: tokens.typography.lineHeight.body,
    borderRadius: tokens.radius.md,
  },
  variants: {
    variant: {
      info: {
        color: tokens.colors.text,
        backgroundColor: colorWithFade(tokens.colors.text, 0.15),
      },
      warning: {
        color: tokens.colors.warning,
        backgroundColor: colorWithFade(tokens.colors.warning, 0.15),
      },
      error: {
        color: tokens.colors.error,
        backgroundColor: colorWithFade(tokens.colors.error, 0.15),
      },
      success: {
        color: tokens.colors.success,
        backgroundColor: colorWithFade(tokens.colors.success, 0.15),
      },
    },
    size: {
      small: { fontSize: tokens.typography.fontSize.sm },
      medium: { fontSize: tokens.typography.fontSize.md },
      large: { fontSize: tokens.typography.fontSize.lg },
    },
    hasTitle: {
      true: {
        gridTemplateAreas: `"icon title actions" ". message message"`,
        gap: `${tokens.spacing.md} ${tokens.spacing.xl}`,
      },
      false: {
        gridTemplateAreas: `"icon message actions"`,
        gap: `0 ${tokens.spacing.xl}`,
      },
    },
  },
});

const icon = style({
  gridArea: "icon",
  display: "flex",
  alignItems: "center",
  height: "1lh",
});

const title = recipe({
  base: {
    gridArea: "title",
    display: "flex",
    alignItems: "center",
    fontWeight: tokens.typography.fontWeight.semibold,
  },
  variants: {
    size: {
      small: { fontSize: tokens.typography.fontSize.md },
      medium: { fontSize: tokens.typography.fontSize.lg },
      large: { fontSize: tokens.typography.fontSize.xl },
    },
  },
});

const message = style({
  gridArea: "message",
  minWidth: 0,
});

const actions = style({
  gridArea: "actions",
});

export const styles = { callout, icon, title, message, actions };
