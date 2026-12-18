import { keyframes, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { colorWithOpacity, mediaQueries, tokens } from "@wondesign/tokens";

const group = recipe({
  base: {
    display: "flex",
    gap: tokens.spacing.md,
    position: "fixed",
  },
  variants: {
    position: {
      "top-left": {
        flexDirection: "column-reverse",
        top: tokens.spacing.layoutSmall,
        left: tokens.spacing.layoutSmall,
      },
      "bottom-left": {
        flexDirection: "column",
        bottom: tokens.spacing.layoutSmall,
        left: tokens.spacing.layoutSmall,
      },
      "top-center": {
        flexDirection: "column-reverse",
        top: tokens.spacing.layoutSmall,
        left: "50%",
        transform: "translateX(-50%)",
      },
      "bottom-center": {
        flexDirection: "column",
        bottom: tokens.spacing.layoutSmall,
        left: "50%",
        transform: "translateX(-50%)",
      },
      "top-right": {
        flexDirection: "column-reverse",
        top: tokens.spacing.layoutSmall,
        right: tokens.spacing.layoutSmall,
      },
      "bottom-right": {
        flexDirection: "column",
        bottom: tokens.spacing.layoutSmall,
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
    zIndex: tokens.zIndex.toast,
  },
  variants: {
    reset: {
      true: {},
      false: {
        display: "inline-flex",
        padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
        gap: tokens.spacing.lg,
        width: "24rem",
        backgroundColor: tokens.colors.surface,
        borderRadius: tokens.radius.md,
        boxShadow: tokens.elevation.lv1,
        transition: "background-color 0.2s ease",
        "@media": {
          [mediaQueries.reducedMotion]: {
            transition: "none",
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
  },
});

const defaultToast = recipe({
  base: {
    backdropFilter: "blur(12px) saturate(1.5)",
  },
  variants: {
    type: {
      default: {
        color: tokens.colors.primary,
        backgroundColor: colorWithOpacity(tokens.colors.primary, 0.2),
        selectors: {
          "&[data-paused]": {
            backgroundColor: colorWithOpacity(tokens.colors.primary, 0.4),
          },
        },
      },
      info: {
        color: tokens.colors.text,
        backgroundColor: colorWithOpacity(tokens.colors.text, 0.2),
        selectors: {
          "&[data-paused]": {
            backgroundColor: colorWithOpacity(tokens.colors.text, 0.4),
          },
        },
      },
      success: {
        color: tokens.colors.success,
        backgroundColor: colorWithOpacity(tokens.colors.success, 0.2),
        selectors: {
          "&[data-paused]": {
            backgroundColor: colorWithOpacity(tokens.colors.success, 0.4),
          },
        },
      },
      warning: {
        color: tokens.colors.warning,
        backgroundColor: colorWithOpacity(tokens.colors.warning, 0.2),
        selectors: {
          "&[data-paused]": {
            backgroundColor: colorWithOpacity(tokens.colors.warning, 0.4),
          },
        },
      },
      error: {
        color: tokens.colors.error,
        backgroundColor: colorWithOpacity(tokens.colors.error, 0.2),
        selectors: {
          "&[data-paused]": {
            backgroundColor: colorWithOpacity(tokens.colors.error, 0.4),
          },
        },
      },
    },
  },
});

const main = style({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  gap: tokens.spacing.sm,
});

export const styles = { group, toast, main, defaultToast };
