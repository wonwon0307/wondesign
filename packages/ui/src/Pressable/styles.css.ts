import { style } from "@vanilla-extract/css";
import { mediaQueries, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

const pressable = style(
  layered({
    margin: 0,
    padding: 0,
    color: "inherit",
    font: "inherit",
    background: "none",
    border: "none",
    selectors: {
      "&[data-disabled]": {
        cursor: "not-allowed",
      },
      "&[data-loading]": {
        cursor: "progress",
      },
      "&:focus-visible": {
        outline: `2px solid ${tokens.colors.primary}`,
      },
    },
    "@media": {
      [mediaQueries.hoverable]: {
        selectors: {
          "&:not([data-disabled], [data-loading], [data-readonly]):hover": {
            cursor: "pointer",
          },
        },
      },
    },
  }),
);

export const styles = { pressable };
