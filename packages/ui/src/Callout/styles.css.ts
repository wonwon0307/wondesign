import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { colorWithFade, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

const callout = recipe({
  base: layered({
    display: "grid",
    gridTemplateColumns: "auto 1fr auto",
    alignItems: "center",
    padding: tokens.spacing.xl,
    borderRadius: tokens.radius.md,
  }),
  variants: {
    variant: {
      info: layered({
        backgroundColor: colorWithFade(tokens.colors.text, 0.15),
      }),
      warning: layered({
        backgroundColor: colorWithFade(tokens.colors.warning, 0.15),
      }),
      error: layered({
        backgroundColor: colorWithFade(tokens.colors.error, 0.15),
      }),
      success: layered({
        backgroundColor: colorWithFade(tokens.colors.success, 0.15),
      }),
    },
    hasTitle: {
      true: layered({
        gridTemplateAreas: `"icon title actions" ". message message"`,
        gap: `${tokens.spacing.lg} ${tokens.spacing.xl}`,
      }),
      false: layered({
        gridTemplateAreas: `"icon message actions"`,
        gap: `0 ${tokens.spacing.xl}`,
      }),
    },
  },
});

const icon = recipe({
  base: layered({
    gridArea: "icon",
    display: "flex",
    alignItems: "center",
    height: "1lh",
  }),
  variants: {
    variant: {
      info: layered({ color: tokens.colors.text }),
      warning: layered({ color: tokens.colors.warning }),
      error: layered({ color: tokens.colors.error }),
      success: layered({ color: tokens.colors.success }),
    },
    size: {
      small: layered({ fontSize: tokens.typography.fontSize.md }),
      medium: layered({ fontSize: tokens.typography.fontSize.lg }),
      large: layered({ fontSize: tokens.typography.fontSize.xl }),
    },
  },
});

const title = style(
  layered({
    gridArea: "title",
  }),
);

const description = style(
  layered({
    gridArea: "message",
    minWidth: 0,
  }),
);

const actions = style(
  layered({
    gridArea: "actions",
  }),
);

export const styles = { callout, icon, title, description, actions };
