import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

const list = recipe({
  base: {},
  variants: {
    reset: {
      true: {},
      false: {
        display: "flex",
        gap: tokens.spacing.lg,
        selectors: {
          "&[data-orientation='vertical']": {
            flexDirection: "column",
          },
          "&[data-orientation='horizontal']": {
            flexDirection: "row",
          },
        },
      },
    },
  },
});

const link = recipe({
  base: {},
  variants: {
    reset: {
      true: {},
      false: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
        fontWeight: tokens.typography.fontWeight.semibold,
        whiteSpace: "nowrap",
        textDecoration: "none",
        color: tokens.colors.textMuted,
        backgroundColor: "transparent",
        borderBottom: `2px solid transparent`,
        cursor: "pointer",
        transition:
          "color 0.15s ease, background-color 0.15s ease, text-decoration-color 0.15s ease",
        selectors: {
          "&:focus-visible": {
            outline: `2px solid ${tokens.colors.primary}`,
            textDecoration: "underline",
          },
          "&[data-disabled]": {
            cursor: "not-allowed",
          },
          "&[data-active]": {
            color: tokens.colors.primary,
            borderBottom: `2px solid ${tokens.colors.primary}`,
          },
          "&[data-orientation='vertical']": {
            borderRadius: tokens.radius.md,
          },
          "&[data-orientation='horizontal']": {
            borderRadius: `${tokens.radius.md} ${tokens.radius.md} 0 0`,
          },
        },
        "@media": {
          [mediaQueries.hoverable]: {
            selectors: {
              "&:not([data-disabled]):hover:not([data-active])": {
                color: tokens.colors.text,
                borderBottom: `2px solid ${tokens.colors.border}`,
              },
            },
          },
        },
      },
    },
    size: {
      small: {
        fontSize: tokens.typography.fontSize.bodySmall,
      },
      medium: {
        fontSize: tokens.typography.fontSize.bodyMedium,
      },
      large: {
        fontSize: tokens.typography.fontSize.bodyLarge,
      },
      reset: {},
    },
  },
});

export const styles = { list, link };
