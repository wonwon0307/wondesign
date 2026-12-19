import { style } from "@vanilla-extract/css";
import { tokens } from "@wondesign/tokens";

import { layered } from "@/layers.css";

export const vars = {
  line: "--wondesign-theme-break-line",
  width: "--wondesign-theme-break-width",
};

const rule = style(
  layered({
    margin: `${tokens.spacing.xl} auto`,
    width: `var(${vars.width})`,
    maxWidth: "100%",
    border: 0,
    borderTop: `var(${vars.line})`,
  }),
);

export const styles = { rule };
