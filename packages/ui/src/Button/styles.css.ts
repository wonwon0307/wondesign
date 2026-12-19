import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

const formButton = recipe({
  base: layered({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: tokens.spacing.md,
    position: "relative",
    lineHeight: tokens.typography.lineHeight.body,
    fontWeight: tokens.typography.fontWeight.medium,
    fontFamily: tokens.typography.fontFamily.normal,
    borderRadius: tokens.radius.sm,
    whiteSpace: "nowrap",
    transition: "opacity 0.3s ease",
    selectors: {
      "&[data-disabled]": {
        opacity: tokens.opacity.disabled,
      },
      "&[data-loading]": {
        opacity: tokens.opacity.pending,
      },
    },
    "@media": {
      [mediaQueries.hoverable]: {
        selectors: {
          "&:hover:not([data-disabled], [data-loading])": {
            opacity: tokens.opacity.hover,
          },
        },
      },
      [mediaQueries.reducedMotion]: {
        transition: "none",
      },
    },
  }),
  variants: {
    size: {
      small: layered({
        padding: `${tokens.spacing.xs} ${tokens.spacing.md}`,
        fontSize: tokens.typography.fontSize.sm,
      }),
      medium: layered({
        padding: `${tokens.spacing.xs} ${tokens.spacing.lg}`,
        fontSize: tokens.typography.fontSize.md,
      }),
      large: layered({
        padding: `${tokens.spacing.sm} ${tokens.spacing.xl}`,
        fontSize: tokens.typography.fontSize.lg,
      }),
    },
    variant: {
      "primary-outlined": layered({
        color: tokens.colors.primary,
        backgroundColor: "transparent",
        border: `1px solid ${tokens.colors.primary}`,
      }),
      "primary-filled": layered({
        color: tokens.colors.onPrimary,
        backgroundColor: tokens.colors.primary,
        border: `1px solid ${tokens.colors.primary}`,
      }),
      "secondary-outlined": layered({
        color: tokens.colors.text,
        backgroundColor: "transparent",
        border: `1px solid ${tokens.colors.text}`,
      }),
      "secondary-filled": layered({
        color: tokens.colors.textInverted,
        backgroundColor: tokens.colors.backgroundInverted,
        border: `1px solid ${tokens.colors.borderInverted}`,
      }),
      "muted-outlined": layered({
        color: tokens.colors.textMuted,
        backgroundColor: "transparent",
        border: `1px solid ${tokens.colors.textMuted}`,
      }),
      "muted-filled": layered({
        color: tokens.colors.textMuted,
        backgroundColor: tokens.colors.backgroundMuted,
        border: `1px solid ${tokens.colors.backgroundMuted}`,
      }),
      "destructive-outlined": layered({
        color: tokens.colors.error,
        backgroundColor: "transparent",
        border: `1px solid ${tokens.colors.error}`,
      }),
      "destructive-filled": layered({
        color: tokens.colors.textInverted,
        backgroundColor: tokens.colors.error,
        border: `1px solid ${tokens.colors.error}`,
      }),
    },
    stretch: {
      true: layered({
        width: "100%",
      }),
    },
  },
});

const hide = style(
  layered({
    opacity: tokens.opacity.hide,
  }),
);

const overlay = style(
  layered({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    inset: 0,
  }),
);

export const styles = { formButton, hide, overlay };
