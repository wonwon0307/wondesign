import { style } from "@vanilla-extract/css";
import { tokens } from "@wondesign/tokens";

const button = style({
  padding: `${tokens.spacing.xs} ${tokens.spacing.md}`,
  border: `1px solid ${tokens.colors.border}`,
  borderRadius: tokens.radius.sm,
  selectors: {
    "&[data-disabled]": {
      opacity: tokens.opacity.disabled,
    },
    "&[data-loading]": {
      opacity: tokens.opacity.pending,
    },
  },
});

const form = style({
  display: "flex",
  gap: tokens.spacing.sm,
});

const input = style({
  padding: `${tokens.spacing.xs} ${tokens.spacing.md}`,
  border: `1px solid ${tokens.colors.border}`,
  borderRadius: tokens.radius.sm,
});

export const styles = { button, form, input };
