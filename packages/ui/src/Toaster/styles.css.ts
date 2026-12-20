import { keyframes, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { colorWithFade, mediaQueries, tokens } from "@wondesign/tokens";

const group = recipe({
  base: {
    display: "flex",
    gap: tokens.spacing.md,
    position: "fixed",
    zIndex: tokens.zIndex.toast,
  },
  variants: {
    position: {
      "top-left": {
        flexDirection: "column-reverse",
        top: tokens.spacing.layoutMedium,
        left: tokens.spacing.layoutSmall,
      },
      "bottom-left": {
        flexDirection: "column",
        bottom: tokens.spacing.layoutMedium,
        left: tokens.spacing.layoutSmall,
      },
      "top-center": {
        flexDirection: "column-reverse",
        top: tokens.spacing.layoutMedium,
        left: "50%",
        transform: "translateX(-50%)",
      },
      "bottom-center": {
        flexDirection: "column",
        bottom: tokens.spacing.layoutMedium,
        left: "50%",
        transform: "translateX(-50%)",
      },
      "top-right": {
        flexDirection: "column-reverse",
        top: tokens.spacing.layoutMedium,
        right: tokens.spacing.layoutSmall,
      },
      "bottom-right": {
        flexDirection: "column",
        bottom: tokens.spacing.layoutMedium,
        right: tokens.spacing.layoutSmall,
      },
    },
  },
});

const slideUpEnter = keyframes({
  from: { transform: "translateY(100%)", opacity: 0 },
  to: { transform: "translateY(0)", opacity: 1 },
});

const slideUpExit = keyframes({
  from: { transform: "translateY(0)", opacity: 1 },
  to: { transform: "translateY(100%)", opacity: 0 },
});

const slideDownEnter = keyframes({
  from: { transform: "translateY(-100%)", opacity: 0 },
  to: { transform: "translateY(0)", opacity: 1 },
});

const slideDownExit = keyframes({
  from: { transform: "translateY(0)", opacity: 1 },
  to: { transform: "translateY(-100%)", opacity: 0 },
});

const toast = recipe({
  base: {
    display: "grid",
    gridTemplateColumns: "auto 1fr auto",
    alignItems: "center",
    gap: `${tokens.spacing.sm} ${tokens.spacing.lg}`,
    transition: "background-color 0.3s ease",
    "@media": {
      [mediaQueries.reducedMotion]: {
        transition: "none",
      },
    },
  },
  variants: {
    type: {
      default: {
        color: tokens.colors.primary,
        backgroundColor: colorWithFade(tokens.colors.primary, 0.15),
        border: `1px solid ${colorWithFade(tokens.colors.primary, 0.3)}`,
        selectors: {
          "&[data-paused]": {
            backgroundColor: colorWithFade(tokens.colors.primary, 0.22),
          },
        },
      },
      info: {
        color: tokens.colors.text,
        backgroundColor: colorWithFade(tokens.colors.text, 0.15),
        border: `1px solid ${colorWithFade(tokens.colors.text, 0.3)}`,
        selectors: {
          "&[data-paused]": {
            backgroundColor: colorWithFade(tokens.colors.text, 0.22),
          },
        },
      },
      success: {
        color: tokens.colors.success,
        backgroundColor: colorWithFade(tokens.colors.success, 0.15),
        border: `1px solid ${colorWithFade(tokens.colors.success, 0.3)}`,
        selectors: {
          "&[data-paused]": {
            backgroundColor: colorWithFade(tokens.colors.success, 0.22),
          },
        },
      },
      warning: {
        color: tokens.colors.warning,
        backgroundColor: colorWithFade(tokens.colors.warning, 0.15),
        border: `1px solid ${colorWithFade(tokens.colors.warning, 0.3)}`,
        selectors: {
          "&[data-paused]": {
            backgroundColor: colorWithFade(tokens.colors.warning, 0.22),
          },
        },
      },
      error: {
        color: tokens.colors.error,
        backgroundColor: colorWithFade(tokens.colors.error, 0.15),
        border: `1px solid ${colorWithFade(tokens.colors.error, 0.3)}`,
        selectors: {
          "&[data-paused]": {
            backgroundColor: colorWithFade(tokens.colors.error, 0.22),
          },
        },
      },
    },
    animate: {
      slideUp: {
        selectors: {
          "&[data-state='open']": {
            animation: `${slideUpEnter} 0.3s ease`,
            "@media": {
              [mediaQueries.reducedMotion]: {
                animation: "none",
              },
            },
          },
          "&[data-state='closed']": {
            animation: `${slideUpExit} 0.3s ease forwards`,
            "@media": {
              [mediaQueries.reducedMotion]: {
                animation: "none",
              },
            },
          },
        },
      },
      slideDown: {
        selectors: {
          "&[data-state='open']": {
            animation: `${slideDownEnter} 0.3s ease`,
            "@media": {
              [mediaQueries.reducedMotion]: {
                animation: "none",
              },
            },
          },
          "&[data-state='closed']": {
            animation: `${slideDownExit} 0.3s ease forwards`,
            "@media": {
              [mediaQueries.reducedMotion]: {
                animation: "none",
              },
            },
          },
        },
      },
      none: {},
    },
    hasDescription: {
      true: {
        gridTemplateAreas: `"icon message close" ". description close"`,
      },
      false: {
        gridTemplateAreas: `"icon message close"`,
      },
    },
  },
});

const icon = style({
  gridArea: "icon",
});

const message = style({
  gridArea: "message",
});

const description = style({
  gridArea: "description",
});

const close = style({
  gridArea: "close",
  fontSize: tokens.typography.fontSize.sm,
});

export const styles = { group, toast, icon, message, description, close };
