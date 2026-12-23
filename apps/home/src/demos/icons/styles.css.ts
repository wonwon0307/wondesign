import { style } from "@vanilla-extract/css";
import { tokens } from "@wondesign/tokens";

const iconGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
  gap: tokens.spacing.md,
});

const iconBox = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: tokens.spacing.md,
  gap: tokens.spacing.sm,
  borderRadius: tokens.radius.md,
  backgroundColor: tokens.colors.backgroundMuted,
});

export const styles = { iconGrid, iconBox };
