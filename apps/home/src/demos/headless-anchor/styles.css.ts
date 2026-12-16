import { style } from "@vanilla-extract/css";
import { tokens } from "@wondesign/tokens";

const anchor = style({
  padding: `${tokens.spacing.xs} ${tokens.spacing.md}`,
  border: `1px solid ${tokens.colors.border}`,
  borderRadius: tokens.radius.sm,
  selectors: {
    "&[data-disabled]": {
      opacity: tokens.opacity.disabled,
    },
  },
});

export const styles = { anchor };
