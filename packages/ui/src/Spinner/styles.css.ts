import { keyframes } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries } from "@wondesign/tokens";

import { layered } from "@/layers.css";

const rotate = keyframes({
  "0%": { transform: "rotate(0deg)" },
  "100%": { transform: "rotate(360deg)" },
});

const spinner = recipe({
  base: layered({
    flexShrink: 0,
    animationName: rotate,
    animationIterationCount: "infinite",
    animationTimingFunction: "linear",
  }),
  variants: {
    speed: {
      slow: layered({
        animationDuration: "1.5s",
        "@media": {
          [mediaQueries.reducedMotion]: {
            animationDuration: "3.75s",
          },
        },
      }),
      normal: layered({
        animationDuration: "1s",
        "@media": {
          [mediaQueries.reducedMotion]: {
            animationDuration: "2.5s",
          },
        },
      }),
      fast: layered({
        animationDuration: "0.5s",
        "@media": {
          [mediaQueries.reducedMotion]: {
            animationDuration: "1.25s",
          },
        },
      }),
    },
  },
});

export const styles = { spinner };
