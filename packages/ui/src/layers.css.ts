import { globalLayer, type StyleRule } from "@vanilla-extract/css";

globalLayer("wondesign-reset");
const ui = globalLayer("wondesign-ui");

export function layered(style: StyleRule): StyleRule {
  return {
    "@layer": {
      [ui]: style,
    },
  };
}
