import { keyframes } from "@vanilla-extract/css";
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
        padding: `${tokens.spacing.lg} ${tokens.spacing.xl}`,
        gap: tokens.spacing.md,
        maxWidth: "32rem",
        position: "fixed",
        top: "40%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        backgroundColor: tokens.colors.surface,
        borderRadius: tokens.radius.md,
        selectors: {
          "&[hidden]": {
            display: "none",
          },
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
      },
    },
  },
  compoundVariants: [
    {
      variants: { centralize: false, reset: false },
      style: { minWidth: "24rem" },
    },
  ],
});

export const styles = { backdrop, alert };
