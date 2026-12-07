import { style } from "@vanilla-extract/css";
import { mediaQueries } from "@wondesign/tokens";

const toggle = style({
  cursor: "pointer",
  zIndex: 1,
});

const defaultIcon = style({
  transition: "transform 0.15s ease",
  selectors: {
    [`${toggle}[data-state='open'] &`]: {
      transform: "rotate(90deg)",
    },
  },
  "@media": {
    [mediaQueries.reducedMotion]: {
      transition: "none",
    },
  },
});

export const styles = { toggle, defaultIcon };
