import { recipe } from "@vanilla-extract/recipes";

const header = recipe({
  variants: {
    hide: {
      true: { display: "none" },
    },
    collapsible: {
      true: { position: "relative" },
    },
  },
});

export const styles = { header };
