import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { mediaQueries, tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  color: "--wondesign-switch-color",
  width: "--wondesign-switch-width",
  height: "--wondesign-switch-height",
};

const button = style(
  layered({
    display: "flex",
    alignItems: "center",
    gap: tokens.spacing.md,
    selectors: {
      "&[data-disabled]": {
        opacity: tokens.opacity.disabled,
      },
    },
  }),
);

const wrapper = style({
  display: "grid",
  gridTemplateColumns: "auto 1fr",
  gridTemplateAreas: `"switch label" ". description"`,
  alignItems: "center",
  gap: `${tokens.spacing.sm} ${tokens.spacing.md}`,
});

const label = style({
  gridArea: "label",
  display: "inline-flex",
});

const description = style({
  gridArea: "description",
  display: "flex",
});

const switchEl = style({
  gridArea: "switch",
  display: "inline-flex",
});

const track = recipe({
  base: layered({
    boxSizing: "border-box",
    flexShrink: 0,
    display: "inline-flex",
    alignItems: "center",
    width: `var(${vars.width})`,
    height: `var(${vars.height})`,
    padding: tokens.spacing.xs,
    backgroundColor: tokens.colors.backgroundMuted,
    borderRadius: tokens.radius.full,
    transition: "background-color 0.2s ease",
    selectors: {
      "&[data-state='checked'], [data-state='checked'] > &": {
        backgroundColor: `var(${vars.color}, ${tokens.colors.primary})`,
      },
      "&[data-disabled]": {
        opacity: tokens.opacity.disabled,
      },
    },
    "@media": {
      [mediaQueries.reducedMotion]: {
        transition: "none",
      },
    },
  }),
  variants: {
    size: {
      small: layered({
        vars: {
          [vars.width]: "28px",
          [vars.height]: "16px",
        },
      }),
      medium: layered({
        vars: {
          [vars.width]: "36px",
          [vars.height]: "20px",
        },
      }),
      large: layered({
        vars: {
          [vars.width]: "44px",
          [vars.height]: "24px",
        },
      }),
    },
  },
});

const thumb = style(
  layered({
    width: `calc(var(${vars.height}) - 2 * ${tokens.spacing.xs})`,
    height: `calc(var(${vars.height}) - 2 * ${tokens.spacing.xs})`,
    borderRadius: tokens.radius.full,
    backgroundColor: tokens.colors.onPrimary,
    boxShadow: tokens.elevation.lv1,
    transition: "transform 0.2s ease",
    selectors: {
      "&[data-state='checked']": {
        transform: `translateX(calc(var(${vars.width}) - var(${vars.height})))`,
      },
    },
    "@media": {
      [mediaQueries.reducedMotion]: {
        transition: "none",
      },
    },
  }),
);

export const styles = {
  button,
  wrapper,
  label,
  description,
  switchEl,
  track,
  thumb,
};
