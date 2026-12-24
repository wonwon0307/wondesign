import { recipe } from "@vanilla-extract/recipes";
import { colorWithOpacity, mediaQueries, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

const vars = {
  cellPadding: "--wondesign-table-cell-padding",
  radius: "--wondesign-table-radius",
};

const table = recipe({
  base: layered({
    borderCollapse: "separate",
    borderSpacing: 0,
  }),
  variants: {
    layout: {
      auto: {},
      fixed: layered({ tableLayout: "fixed" }),
    },
    reset: {
      true: {},
      false: layered({
        [vars.radius]: tokens.radius.md,
        textAlign: "left",
        color: tokens.colors.text,
        lineHeight: tokens.typography.lineHeight.body,
        fontVariantNumeric: "tabular-nums",
        backgroundColor: tokens.colors.surface,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `var(${vars.radius})`,
        selectors: {
          "&[data-size='small']": {
            fontSize: tokens.typography.fontSize.sm,
            [vars.cellPadding]: `${tokens.spacing.sm} ${tokens.spacing.md}`,
          },
          "&[data-size='medium']": {
            fontSize: tokens.typography.fontSize.md,
            [vars.cellPadding]: `${tokens.spacing.md} ${tokens.spacing.lg}`,
          },
          "&[data-size='large']": {
            fontSize: tokens.typography.fontSize.lg,
            [vars.cellPadding]: `${tokens.spacing.lg} ${tokens.spacing.xl}`,
          },
        },
      }),
    },
  },
});

const row = recipe({
  variants: {
    striped: {
      true: layered({
        selectors: {
          "&:where(:nth-child(even))": {
            backgroundColor: colorWithOpacity(
              tokens.colors.backgroundMuted,
              0.5,
            ),
          },
        },
      }),
    },
    selected: {
      true: layered({
        backgroundColor: colorWithOpacity(tokens.colors.primary, 0.2),
      }),
    },
    hoverable: {
      true: layered({
        "@media": {
          [mediaQueries.hoverable]: {
            selectors: {
              "&:hover": { backgroundColor: tokens.colors.backgroundHighlight },
              "&[data-selected]:hover": {
                backgroundColor: colorWithOpacity(tokens.colors.primary, 0.3),
              },
            },
          },
        },
      }),
    },
    dimmed: {
      true: layered({ opacity: tokens.opacity.disabled }),
    },
  },
});

const innerRadius = `calc(var(${vars.radius}) - 2px)`;

const cell = recipe({
  variants: {
    align: {
      left: layered({ textAlign: "left" }),
      center: layered({ textAlign: "center" }),
      right: layered({ textAlign: "right" }),
    },
    reset: {
      true: {},
      false: layered({
        padding: `var(${vars.cellPadding})`,
        borderBottom: `1px solid ${tokens.colors.borderMuted}`,
        verticalAlign: "middle",
        selectors: {
          "table > :last-child > tr:last-child > &": { borderBottom: "none" },
          "table > :first-child > tr:first-child > &:first-child": {
            borderTopLeftRadius: innerRadius,
          },
          "table > :first-child > tr:first-child > &:last-child": {
            borderTopRightRadius: innerRadius,
          },
          "table > :last-child > tr:last-child > &:first-child": {
            borderBottomLeftRadius: innerRadius,
          },
          "table > :last-child > tr:last-child > &:last-child": {
            borderBottomRightRadius: innerRadius,
          },
        },
      }),
    },
  },
});

const head = recipe({
  variants: {
    reset: {
      true: {},
      false: layered({
        fontWeight: tokens.typography.fontWeight.semibold,
        whiteSpace: "nowrap",
        color: tokens.colors.textMuted,
        backgroundColor: tokens.colors.backgroundMuted,
        borderBottomColor: tokens.colors.border,
      }),
    },
    sticky: {
      true: layered({
        position: "sticky",
        top: 0,
        zIndex: tokens.zIndex.sticky,
      }),
    },
  },
});

export const styles = { table, row, head, cell };
