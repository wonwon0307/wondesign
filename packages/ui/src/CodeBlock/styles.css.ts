import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { tokens } from "@wondesign/tokens";

export const vars = {
  numLines: "--wondesign-codeblock-numlines",
};

const wrapper = style({
  display: "flex",
  flexDirection: "column",
  margin: `${tokens.spacing.md} 0`,
  position: "relative",
  borderRadius: tokens.radius.sm,
  border: `1px solid ${tokens.colors.border}`,
  boxShadow: tokens.elevation.lv1,
  overflow: "hidden",
});

const header = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: `${tokens.spacing.sm} ${tokens.spacing.lg}`,
  gap: tokens.spacing.md,
  backgroundColor: tokens.colors.background,
  borderBottom: `1px solid ${tokens.colors.borderMuted}`,
});

const title = recipe({
  base: {
    flex: 1,
    fontFamily: tokens.typography.fontFamily.code,
  },
  variants: {
    size: {
      small: {
        fontSize: tokens.typography.fontSize.bodyExtraSmall,
      },
      medium: {
        fontSize: tokens.typography.fontSize.bodySmall,
      },
      large: {
        fontSize: tokens.typography.fontSize.bodyMedium,
      },
    },
  },
});

const codeBlock = recipe({
  variants: {
    size: {
      small: {
        fontSize: tokens.typography.fontSize.bodyExtraSmall,
      },
      medium: {
        fontSize: tokens.typography.fontSize.bodySmall,
      },
      large: {
        fontSize: tokens.typography.fontSize.bodyMedium,
      },
    },
    vertical: {
      hidden: {
        overflowY: "hidden",
      },
      scroll: {
        maxHeight: `calc(var(${vars.numLines}) * 1lh)`,
        overflowY: "scroll",
      },
    },
  },
});

const pre = recipe({
  base: {
    margin: 0,
    whiteSpace: "pre",
  },
  variants: {
    reset: {
      true: {},
      false: {
        boxSizing: "content-box",
        padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
        lineHeight: tokens.typography.lineHeight.body,
        fontWeight: tokens.typography.fontWeight.medium,
        backgroundColor: tokens.colors.backgroundMuted,
        tabSize: 2,
        overflowX: "auto",
        scrollbarWidth: "thin",
        selectors: {
          "&:focus-visible": {
            outline: `2px solid ${tokens.colors.primary}`,
            outlineOffset: "-2px",
          },
        },
      },
    },
  },
});

const code = recipe({
  base: {
    fontFamily: tokens.typography.fontFamily.code,
  },
  variants: {
    showLineNumbers: {
      true: {
        counterReset: "line",
      },
    },
  },
});

const line = recipe({
  base: {
    display: "block",
  },
  variants: {
    showLineNumbers: {
      true: {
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
      },
    },
  },
});

const copy = recipe({
  variants: {
    floating: {
      true: {
        position: "absolute",
        top: tokens.spacing.md,
        right: tokens.spacing.md,
        transform: "translate(10%, -10%)",
      },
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
