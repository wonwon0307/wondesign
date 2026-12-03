import { style, keyframes } from "@vanilla-extract/css";
import { mediaQueries, tokens } from "@wondesign/tokens";

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const fadeOut = keyframes({
  from: { opacity: 1 },
  to: { opacity: 0 },
});

const backdrop = style({
  position: "fixed",
  inset: 0,
  backgroundColor: tokens.colors.overlay,
  backdropFilter: "blur(4px)",
  zIndex: tokens.zIndex.overlay,
});

const main = style({
  display: "flex",
  flexDirection: "column",
  maxWidth: "360px",
  width: "100%",
  position: "fixed",
  top: "35%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  backgroundColor: tokens.colors.surface,
  borderRadius: tokens.radius.md,
  zIndex: tokens.zIndex.alert,
  selectors: {
    "&[data-state='open']": {
      animation: `${fadeIn} 0.3s ease`,
      "@media": {
        [mediaQueries.reducedMotion]: {
          animation: "none",
        },
      },
    },
    "&[data-state='closed']": {
      animation: `${fadeOut} 0.3s ease forwards`,
      "@media": {
        [mediaQueries.reducedMotion]: {
          animation: "none",
        },
      },
    },
  },
  "@media": {
    [mediaQueries.breakpoints.small]: {
      width: "90%",
    },
    [mediaQueries.breakpoints.notSmall]: {
      width: "50%",
    },
  },
});

const title = style({
  margin: `${tokens.spacing.md} 0`,
  color: tokens.colors.text,
  fontSize: tokens.typography.fontSize.headingSmall,
  fontWeight: tokens.typography.fontWeight.medium,
  lineHeight: tokens.typography.lineHeight.heading,
});

const message = style({
  color: tokens.colors.textMuted,
  fontSize: tokens.typography.fontSize.bodyMedium,
  fontWeight: tokens.typography.fontWeight.regular,
  lineHeight: tokens.typography.lineHeight.body,
});

const buttons = style({
  display: "flex",
  alignItems: "center",
  marginTop: tokens.spacing.lg,
  padding: `${tokens.spacing.md} ${tokens.spacing.xl}`,
  gap: tokens.spacing.md,
  borderTop: `1px solid ${tokens.colors.borderMuted}`,
  borderBottomLeftRadius: "inherit",
  borderBottomRightRadius: "inherit",
  backgroundColor: tokens.colors.backgroundMuted,
});

export const styles = { backdrop, main, title, message, buttons };
