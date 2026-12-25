import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  maxNumLines: "--wondesign-label-max-num-lines",
};

const label = recipe({
  base: layered({
    lineHeight: tokens.typography.lineHeight.body,
    fontFamily: tokens.typography.fontFamily.normal,
    fontWeight: tokens.typography.fontWeight.regular,
    selectors: {
      "&[data-disabled]": {
        color: tokens.colors.textMuted,
      },
      "&[data-required]::after": {
        content: '"*" / ""',
        marginLeft: tokens.spacing.xs,
        color: tokens.colors.error,
      },
    },
  }),
  variants: {
    size: {
      small: layered({ fontSize: tokens.typography.fontSize.xs }),
      medium: layered({ fontSize: tokens.typography.fontSize.sm }),
      large: layered({ fontSize: tokens.typography.fontSize.md }),
    },
    clamped: {
      true: layered({
        display: "-webkit-box",
        minWidth: 0,
        WebkitBoxOrient: "vertical",
        WebkitLineClamp: `var(${vars.maxNumLines})`,
        overflow: "hidden",
        overflowWrap: "anywhere",
        textOverflow: "ellipsis",
      }),
    },
  },
});

export const styles = { label };
