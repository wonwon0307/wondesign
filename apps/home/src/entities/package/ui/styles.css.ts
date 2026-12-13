import { style } from "@vanilla-extract/css";
import { tokens } from "@wondesign/tokens";

const callout = style({
  marginTop: tokens.spacing.layoutMedium,
  gap: tokens.spacing.xl,
});

const icon = style({
  margin: `0 ${tokens.spacing.sm}`,
});

const right = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.spacing.md,
});

const report = style({
  color: tokens.colors.warning,
});

export const styles = { callout, icon, right, report };
