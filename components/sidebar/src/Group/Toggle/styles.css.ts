import { recipe } from "@vanilla-extract/recipes";

const toggle = recipe({
  base: {
    cursor: "pointer",
  },
  variants: {
    overlay: {
      true: {
        position: "absolute",
        borderRadius: "inherit",
        inset: 0,
        zIndex: 0,
      },
    },
  },
});

export const styles = { toggle };
