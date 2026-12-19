import { recipe } from "@vanilla-extract/recipes";
import { colorWithOpacity, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  color: "--wondesign-badge-color",
};

const colorVariable = `var(${vars.color}, ${tokens.colors.primary})`;

const badge = recipe({
  base: layered({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: `${tokens.spacing.xs} ${tokens.spacing.md}`,
    gap: tokens.spacing.sm,
    whiteSpace: "nowrap",
  }),
  variants: {
    size: {
      small: layered({ fontSize: tokens.typography.fontSize.xs }),
      medium: layered({ fontSize: tokens.typography.fontSize.sm }),
      large: layered({ fontSize: tokens.typography.fontSize.md }),
    },
    shape: {
      rounded: layered({ borderRadius: tokens.radius.sm }),
      pill: layered({ borderRadius: tokens.radius.full }),
    },
    bold: {
      false: layered({ fontWeight: tokens.typography.fontWeight.regular }),
      true: layered({ fontWeight: tokens.typography.fontWeight.semibold }),
    },
    appearance: {
      soft: layered({
        color: colorVariable,
        backgroundColor: colorWithOpacity(colorVariable, 0.18),
        border: `1px solid transparent`,
      }),
      solid: layered({
        color: tokens.colors.onPrimary,
        backgroundColor: colorVariable,
        border: `1px solid ${colorVariable}`,
      }),
      outlined: layered({
        color: colorVariable,
        border: `1px solid ${colorVariable}`,
      }),
    },
  },
});

export const styles = { badge };
