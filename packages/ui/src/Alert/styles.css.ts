import { keyframes, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

const backdrop = recipe({
  base: {
    position: "fixed",
    inset: 0,
    zIndex: tokens.zIndex.overlay,
  },
  variants: {
    reset: {
      true: {},
      false: {
        backgroundColor: tokens.colors.overlay,
        backdropFilter: "blur(4px)",
      },
    },
  },
});

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const fadeOut = keyframes({
  from: { opacity: 1 },
  to: { opacity: 0 },
});

const alert = recipe({
  base: {
    zIndex: tokens.zIndex.alert,
  },
  variants: {
    centralize: {
      true: {
        alignItems: "center",
        textAlign: "center",
      },
    },
    reset: {
      true: {},
      false: {
        display: "flex",
        flexDirection: "column",
        maxWidth: "360px",
        width: "100%",
        position: "fixed",
        top: "35%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        backgroundColor: tokens.colors.surface,
        borderRadius: tokens.radius.md,
        selectors: {
          "&[data-state='open']": {
            animation: `${fadeIn} 0.3s ease`,
            "@media": {
              [mediaQueries.reducedMotion]: {
                animation: "none",
              },
            },
          },
          "&[data-state='closed']": {
            animation: `${fadeOut} 0.3s ease forwards`,
            "@media": {
              [mediaQueries.reducedMotion]: {
                animation: "none",
              },
            },
          },
        },
        "@media": {
          [mediaQueries.breakpoints.small]: {
            width: "90%",
          },
          [mediaQueries.breakpoints.notSmall]: {
            width: "50%",
          },
        },
      },
    },
  },
});

const header = recipe({
  base: {
    display: "flex",
    padding: `0 ${tokens.spacing.xl}`,
  },
  variants: {
    centralize: {
      true: {
        flexDirection: "column",
        alignItems: "center",
        paddingTop: tokens.spacing.xl,
      },
      false: {
        flexDirection: "row",
        paddingTop: tokens.spacing.md,
        gap: tokens.spacing.md,
      },
    },
  },
});

const icon = recipe({
  base: {},
  variants: {
    variant: {
      primary: {
        color: tokens.colors.primary,
      },
      secondary: {
        color: tokens.colors.text,
      },
      destructive: {
        color: tokens.colors.error,
      },
    },
  },
});

const description = style({
  padding: `0 ${tokens.spacing.xl} ${tokens.spacing.md} ${tokens.spacing.xl}`,
  color: tokens.colors.textMuted,
});

const buttons = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    marginTop: tokens.spacing.lg,
    padding: `${tokens.spacing.md} ${tokens.spacing.xl}`,
    gap: tokens.spacing.md,
    borderTop: `1px solid ${tokens.colors.borderMuted}`,
    borderBottomLeftRadius: "inherit",
    borderBottomRightRadius: "inherit",
    backgroundColor: tokens.colors.backgroundMuted,
  },
  variants: {
    centralize: {
      true: {
        width: "100%",
      },
      false: {
        justifyContent: "flex-end",
      },
    },
  },
});

export const styles = { backdrop, alert, header, icon, description, buttons };
