import { recipe } from "@vanilla-extract/recipes";

const subitems = recipe({
  variants: {
    hide: {
      true: { display: "none" },
    },
  },
});

export const styles = { subitems };
