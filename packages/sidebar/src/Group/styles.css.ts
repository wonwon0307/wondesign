import { style } from "@vanilla-extract/css";
import { mediaQueries, tokens } from "@wondesign/tokens";

const header = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: `${tokens.spacing.sm} ${tokens.spacing.lg}`,
  borderRadius: tokens.radius.sm,
  fontSize: tokens.typography.fontSize.bodySmall,
  fontWeight: tokens.typography.fontWeight.semibold,
  color: tokens.colors.textMuted,
  userSelect: "none",
  "@media": {
    [mediaQueries.hoverable]: {
      selectors: {
        "&:hover": {
          backgroundColor: tokens.colors.backgroundHighlight,
        },
      },
    },
  },
});

const labelSlot = style({
  flex: 1,
  display: "flex",
  alignItems: "center",
  gap: tokens.spacing.md,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

const right = style({
  zIndex: 1,
  opacity: tokens.opacity.hide,
  transition: "opacity 0.15s ease",
  selectors: {
    [`${header}:focus-within &`]: {
      opacity: tokens.opacity.normal,
    },
  },
  "@media": {
    [mediaQueries.hoverable]: {
      selectors: {
        [`${header}:hover &`]: {
          opacity: tokens.opacity.normal,
        },
      },
    },
  },
});

const overlayToggle = style({
  selectors: {
    "&:focus-visible": {
      outlineOffset: "-2px",
    },
  },
});

const icon = style({
  transition: "transform 200ms ease, opacity 200ms ease",
  opacity: tokens.opacity.hide,
  selectors: {
    [`${header}:focus-within &`]: {
      opacity: tokens.opacity.normal,
    },
    [`${header}:has(${overlayToggle}[data-state="open"]) &`]: {
      transform: "rotate(90deg)",
    },
  },
  "@media": {
    [mediaQueries.hoverable]: {
      selectors: {
        [`${header}:hover &`]: {
          opacity: tokens.opacity.normal,
        },
      },
    },
    [mediaQueries.reducedMotion]: {
      transition: "none",
    },
  },
});

const subitems = style({
  display: "flex",
  flexDirection: "column",
  paddingTop: tokens.spacing.sm,
  gap: tokens.spacing.md,
  height: "auto",
  overflow: "hidden",
  interpolateSize: "allow-keywords",
  transition: "height 200ms ease, padding-top 200ms ease, opacity 200ms ease",
  "@media": {
    [mediaQueries.reducedMotion]: {
      transition: "none",
    },
  },
  selectors: {
    "&[data-state='closed']": {
      paddingTop: 0,
      height: 0,
      opacity: 0,
    },
    "&[hidden]": {
      visibility: "hidden",
    },
  },
});

export const styles = {
  header,
  labelSlot,
  right,
  overlayToggle,
  icon,
  subitems,
};
