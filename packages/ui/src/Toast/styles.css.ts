import { style } from "@vanilla-extract/css";
import { tokens } from "@wondesign/tokens";

const main = style({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  gap: tokens.spacing.sm,
});

const description = style({
  color: tokens.colors.textMuted,
});

export const styles = { main, description };
