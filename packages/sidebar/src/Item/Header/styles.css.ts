import { style } from "@vanilla-extract/css";

const header = style({
  display: "flex",
  alignItems: "center",
  position: "relative",
  cursor: "pointer",
});

const label = style({
  flex: 1,
});

const overlayLink = style({
  position: "absolute",
  borderRadius: "inherit",
  inset: 0,
  zIndex: 0,
  selectors: {
    "&:focus-visible": {
      outlineOffset: "-2px",
    },
  },
});

export const styles = { header, label, overlayLink };
