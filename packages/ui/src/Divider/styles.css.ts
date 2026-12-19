import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  line: "--wondesign-divider-line",
};

const horizontal = recipe({
  base: layered({
    flexShrink: 0,
    alignSelf: "stretch",
  }),
  variants: {
    withLabel: {
      true: layered({
        display: "flex",
        alignItems: "center",
        gap: tokens.spacing.md,
        color: tokens.colors.textMuted,
        fontWeight: tokens.typography.fontWeight.medium,
        lineHeight: tokens.typography.lineHeight.single,
        fontSize: tokens.typography.fontSize.md,
        textAlign: "center",
        selectors: {
          "&::before, &::after": {
            content: '""',
            flex: 1,
            borderTop: `var(${vars.line})`,
          },
        },
      }),
      false: layered({
        borderTop: `var(${vars.line})`,
      }),
    },
    labelAlign: {
      start: layered({ selectors: { "&::before": { display: "none" } } }),
      center: {},
      end: layered({ selectors: { "&::after": { display: "none" } } }),
    },
  },
});

const vertical = recipe({
  base: layered({
    flexShrink: 0,
    alignSelf: "stretch",
  }),
  variants: {
    withLabel: {
      true: layered({
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: tokens.spacing.md,
        color: tokens.colors.textMuted,
        fontWeight: tokens.typography.fontWeight.medium,
        lineHeight: tokens.typography.lineHeight.single,
        fontSize: tokens.typography.fontSize.md,
        textAlign: "center",
        selectors: {
          "&::before, &::after": {
            content: '""',
            flex: 1,
            borderLeft: `var(${vars.line})`,
          },
        },
      }),
      false: layered({
        borderLeft: `var(${vars.line})`,
      }),
    },
    labelAlign: {
      start: layered({ selectors: { "&::before": { display: "none" } } }),
      center: {},
      end: layered({ selectors: { "&::after": { display: "none" } } }),
    },
  },
});

export const styles = { horizontal, vertical };
