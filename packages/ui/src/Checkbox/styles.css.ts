import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { colorWithOpacity, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  color: "--wondesign-checkbox-color",
};

const wrapper = style({
  display: "grid",
  gridTemplateColumns: "auto 1fr",
  gridTemplateAreas: `"indicator label" ". description" ". error"`,
  alignItems: "center",
  gap: `${tokens.spacing.sm} ${tokens.spacing.md}`,
});

const label = style({
  gridArea: "label",
  display: "inline-flex",
});

const description = style({
  gridArea: "description",
  display: "flex",
});

const error = style({
  gridArea: "error",
  display: "inline-flex",
});

const fieldIndicator = style({
  gridArea: "indicator",
  display: "inline-flex",
});

const checkbox = style(
  layered({
    display: "flex",
    alignItems: "center",
    gap: tokens.spacing.sm,
    selectors: {
      "&[data-disabled]": {
        color: tokens.colors.textMuted,
      },
    },
  }),
);

const indicator = recipe({
  base: layered({
    display: "inline-flex",
    color: tokens.colors.onPrimary,
    backgroundColor: `var(${vars.color}, ${tokens.colors.primary})`,
    border: `1px solid var(${vars.color}, ${tokens.colors.primary})`,
    borderRadius: tokens.radius.sm,
    transition: "background-color 0.3s ease, border 0.3s ease",
    selectors: {
      "&[data-state='unchecked']": {
        backgroundColor: "transparent",
        border: `1px solid ${tokens.colors.border}`,
      },
      "&[data-disabled]": {
        opacity: tokens.opacity.disabled,
        cursor: "not-allowed",
      },
      "&[data-invalid]": {
        border: `1px solid ${colorWithOpacity(tokens.colors.error, 0.5)}`,
        boxShadow: tokens.elevation.lv2,
      },
    },
  }),
  variants: {
    size: {
      small: layered({
        width: "16px",
        height: "16px",
      }),
      medium: layered({
        width: "18px",
        height: "18px",
      }),
      large: layered({
        width: "24px",
        height: "24px",
      }),
    },
  },
});

export const styles = {
  wrapper,
  label,
  description,
  error,
  fieldIndicator,
  checkbox,
  indicator,
};
