import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

const paragraph = recipe({
  base: layered({
    margin: `${tokens.spacing.sm} 0`,
    maxWidth: "100%",
    textWrap: "pretty",
    lineHeight: tokens.typography.lineHeight.paragraph,
    fontWeight: tokens.typography.fontWeight.regular,
    fontFamily: tokens.typography.fontFamily.normal,
  }),
  variants: {
    size: {
      small: layered({ fontSize: tokens.typography.fontSize.sm }),
      medium: layered({ fontSize: tokens.typography.fontSize.md }),
      large: layered({ fontSize: tokens.typography.fontSize.lg }),
    },
    tone: {
      default: layered({ color: tokens.colors.text }),
      muted: layered({ color: tokens.colors.textMuted }),
      inverted: layered({ color: tokens.colors.textInverted }),
    },
    clamped: {
      true: layered({
        display: "-webkit-box",
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
        minWidth: 0,
        overflowWrap: "anywhere",
        textOverflow: "ellipsis",
      }),
    },
  },
});

export const styles = { paragraph };
