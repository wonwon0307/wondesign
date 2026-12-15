import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

const toc = style({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignSelf: "flex-start",
  marginTop: tokens.spacing.layoutMedium,
  gap: tokens.spacing.lg,
  position: "sticky",
  top: "128px",
  borderLeft: `1px solid ${tokens.colors.border}`,
  "@media": {
    [mediaQueries.breakpoints.notLarge]: {
      // mobile 환경에서는 toc를 숨긴다
      display: "none",
    },
  },
});

const heading = style({
  padding: `0 ${tokens.spacing.md}`,
  fontSize: tokens.typography.fontSize.bodyMedium,
  fontWeight: tokens.typography.fontWeight.bold,
});

const list = style({
  display: "flex",
  flexDirection: "column",
  marginBottom: tokens.spacing.lg,
  padding: `0 ${tokens.spacing.lg}`,
});

const link = recipe({
  base: {
    display: "block",
    color: tokens.colors.textMuted,
    fontSize: tokens.typography.fontSize.bodySmall,
    fontWeight: tokens.typography.fontWeight.medium,
    selectors: {
      '&[aria-current="location"]': {
        color: tokens.colors.primary,
        fontWeight: tokens.typography.fontWeight.semibold,
      },
    },
  },
  variants: {
    depth: {
      1: {},
      2: {},
      3: {
        paddingLeft: tokens.spacing.lg,
      },
      4: {
        paddingLeft: tokens.spacing.xl,
      },
      5: {},
      6: {},
    },
  },
});

export const styles = { toc, heading, list, link };
