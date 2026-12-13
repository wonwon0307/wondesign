import { recipe } from "@vanilla-extract/recipes";
import { colorWithOpacity, tokens } from "@wondesign/tokens";

export const vars = {
  color: "--wondesign-badge-color",
};

const colorVariable = `var(${vars.color}, ${tokens.colors.primary})`;

const badge = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: `${tokens.spacing.xs} ${tokens.spacing.md}`,
    gap: tokens.spacing.sm,
    whiteSpace: "nowrap",
  },
  variants: {
    size: {
      small: {
        fontSize: tokens.typography.fontSize.bodyExtraSmall,
      },
      medium: {
        fontSize: tokens.typography.fontSize.bodySmall,
      },
      large: {
        fontSize: tokens.typography.fontSize.bodyMedium,
      },
    },
    shape: {
      rounded: {
        borderRadius: tokens.radius.sm,
      },
      pill: {
        borderRadius: tokens.radius.full,
      },
    },
    bold: {
      false: {
        fontWeight: tokens.typography.fontWeight.regular,
      },
      true: {
        fontWeight: tokens.typography.fontWeight.semibold,
      },
    },
    appearance: {
      soft: {
        color: colorVariable,
        backgroundColor: colorWithOpacity(colorVariable, 0.18),
        border: `1px solid transparent`,
      },
      solid: {
        color: tokens.colors.onPrimary,
        backgroundColor: colorVariable,
        border: `1px solid ${colorVariable}`,
      },
      outlined: {
        color: colorVariable,
        border: `1px solid ${colorVariable}`,
      },
    },
  },
});

export const styles = { badge };
