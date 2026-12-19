import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  numLines: "--wondesign-codeblock-numlines",
};

const wrapper = style(
  layered({
    display: "flex",
    flexDirection: "column",
    position: "relative",
    borderRadius: tokens.radius.sm,
    border: `1px solid ${tokens.colors.border}`,
    boxShadow: tokens.elevation.lv1,
    overflow: "hidden",
  }),
);

const header = style(
  layered({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: `${tokens.spacing.sm} ${tokens.spacing.lg}`,
    gap: tokens.spacing.md,
    backgroundColor: tokens.colors.background,
    borderBottom: `1px solid ${tokens.colors.borderMuted}`,
  }),
);

const title = recipe({
  base: layered({
    flex: 1,
    fontFamily: tokens.typography.fontFamily.code,
  }),
  variants: {
    size: {
      small: layered({ fontSize: tokens.typography.fontSize.xs }),
      medium: layered({ fontSize: tokens.typography.fontSize.sm }),
      large: layered({ fontSize: tokens.typography.fontSize.md }),
    },
  },
});

const codeBlock = recipe({
  variants: {
    size: {
      small: layered({ fontSize: tokens.typography.fontSize.xs }),
      medium: layered({ fontSize: tokens.typography.fontSize.sm }),
      large: layered({ fontSize: tokens.typography.fontSize.md }),
    },
    vertical: {
      hidden: layered({
        overflowY: "hidden",
      }),
      scroll: layered({
        maxHeight: `calc(var(${vars.numLines}) * 1lh)`,
        overflowY: "auto",
      }),
    },
  },
});

const pre = recipe({
  base: layered({
    margin: 0,
    whiteSpace: "pre",
    overflowX: "auto",
  }),
  variants: {
    reset: {
      true: {},
      false: layered({
        boxSizing: "content-box",
        padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
        lineHeight: tokens.typography.lineHeight.body,
        fontWeight: tokens.typography.fontWeight.medium,
        backgroundColor: tokens.colors.backgroundMuted,
        tabSize: 2,
        scrollbarWidth: "thin",
        selectors: {
          "&:focus-visible": {
            outline: `2px solid ${tokens.colors.primary}`,
            outlineOffset: "-2px",
          },
        },
      }),
    },
  },
});

const code = recipe({
  base: layered({
    fontFamily: tokens.typography.fontFamily.code,
  }),
  variants: {
    showLineNumbers: {
      true: layered({ counterReset: "line" }),
    },
  },
});

const line = recipe({
  base: layered({
    display: "block",
  }),
  variants: {
    showLineNumbers: {
      true: layered({
        selectors: {
          "&::before": {
            counterIncrement: "line",
            content: "counter(line)",
            display: "inline-block",
            minWidth: "2ch",
            marginRight: tokens.spacing.xl,
            textAlign: "right",
            userSelect: "none",
          },
        },
      }),
    },
  },
});

const copy = recipe({
  variants: {
    floating: {
      true: layered({
        position: "absolute",
        top: tokens.spacing.md,
        right: tokens.spacing.md,
        transform: "translate(10%, -10%)",
      }),
      false: {},
    },
  },
});

export const styles = {
  wrapper,
  header,
  title,
  codeBlock,
  pre,
  code,
  line,
  copy,
};
