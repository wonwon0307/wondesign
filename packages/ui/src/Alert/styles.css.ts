import { keyframes } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

const backdrop = recipe({
  base: layered({
    position: "fixed",
    inset: 0,
    zIndex: tokens.zIndex.overlay,
    selectors: {
      "&[hidden]": {
        display: "none !important",
      },
    },
  }),
  variants: {
    reset: {
      true: {},
      false: layered({
        backgroundColor: tokens.colors.overlay,
        backdropFilter: "blur(4px)",
      }),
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
  base: layered({
    zIndex: tokens.zIndex.alert,
    selectors: {
      "&[hidden]": {
        display: "none !important",
      },
    },
  }),
  variants: {
    centralize: {
      true: layered({
        alignItems: "center",
        textAlign: "center",
      }),
    },
    reset: {
      true: {},
      false: layered({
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
      }),
    },
  },
  compoundVariants: [
    {
      variants: { centralize: false, reset: false },
      style: layered({ minWidth: "24rem" }),
    },
  ],
});

export const styles = { backdrop, alert };
