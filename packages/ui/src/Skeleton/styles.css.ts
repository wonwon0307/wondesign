import { keyframes, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  lineWidth: "--wondesign-skeleton-line-width",
  width: "--wondesign-skeleton-width",
  height: "--wondesign-skeleton-height",
};

const pulse = keyframes({
  "0%, 100%": { opacity: 1 },
  "50%": { opacity: 0.4 },
});

const wave = keyframes({
  "0%": { transform: "translateX(-100%)" },
  "80%, 100%": { transform: "translateX(100%)" },
});

const lines = style(
  layered({
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacing.sm,
    width: `var(${vars.lineWidth}, 100%)`,
  }),
);

const skeleton = recipe({
  base: layered({
    display: "block",
    backgroundColor: tokens.colors.border,
  }),
  variants: {
    circle: {
      true: layered({
        flexShrink: 0,
        width: `var(${vars.width}, 40px)`,
        height: `var(${vars.width}, 40px)`,
        aspectRatio: "1 / 1",
        borderRadius: tokens.radius.full,
      }),
      false: layered({
        width: `var(${vars.width}, 100%)`,
        height: `var(${vars.height}, 1em)`,
      }),
    },
    animation: {
      pulse: layered({
        animation: `${pulse} 1.5s ease-in-out infinite`,
        "@media": {
          [mediaQueries.reducedMotion]: { animationDuration: "3s" },
        },
      }),
      wave: layered({
        position: "relative",
        overflow: "hidden",
        selectors: {
          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            width: "150%",
            background: `linear-gradient(105deg, transparent 10%, ${tokens.colors.border} 50%, transparent 90%)`,
            transform: "translateX(-100%)",
            animation: `${wave} 2s cubic-bezier(0.4, 0, 0.2, 1) infinite`,
          },
        },
        "@media": {
          [mediaQueries.reducedMotion]: {
            selectors: {
              "&::after": {
                display: "none",
              },
            },
            animation: `${pulse} 3s ease-in-out infinite`,
          },
        },
      }),
      none: {},
    },
    radius: {
      none: {},
      small: layered({ borderRadius: tokens.radius.sm }),
      medium: layered({ borderRadius: tokens.radius.md }),
      large: layered({ borderRadius: tokens.radius.lg }),
    },
  },
});

export const styles = { lines, skeleton };
