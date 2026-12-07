import { style } from "@vanilla-extract/css";
import { mediaQueries, tokens } from "@wondesign/tokens";

const toggle = style({
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  padding: tokens.spacing.md,
  borderRadius: tokens.radius.md,
  color: tokens.colors.textMuted,
  transition: "background-color 0.3s ease, color 0.3s ease",
  selectors: {
    "&:hover": {
      backgroundColor: tokens.colors.backgroundHighlight,
      color: tokens.colors.text,
    },
  },
  "@media": {
    [mediaQueries.reducedMotion]: {
      transition: "none",
    },
  },
});

const sidebarIcon = style({
  display: "flex",
  transition: "opacity 0.15s ease",
  opacity: tokens.opacity.normal,
  selectors: {
    [`${toggle}:hover &`]: { opacity: tokens.opacity.hide },
  },
  "@media": {
    [mediaQueries.reducedMotion]: {
      transition: "none",
    },
  },
});

const arrowIcon = style({
  position: "absolute",
  display: "flex",
  opacity: tokens.opacity.hide,
  transition: "opacity 0.15s ease, transform 0.2s ease",
  selectors: {
    [`${toggle}:hover &`]: { opacity: tokens.opacity.normal },
    [`${toggle}[data-side="left"][data-open="true"] &`]: {
      transform: "scaleX(-1)",
    },
    [`${toggle}[data-side="right"][data-open="false"] &`]: {
      transform: "scaleX(-1)",
    },
  },
  "@media": {
    [mediaQueries.reducedMotion]: {
      transition: "none",
    },
  },
});

export const styles = { toggle, sidebarIcon, arrowIcon };
