import { CheckboxRoot } from "./Root";
import { CheckboxIndicator } from "./Indicator";

export const Checkbox = Object.assign(CheckboxRoot, {
  Indicator: CheckboxIndicator,
});

export { useCheckbox } from "./contexts";

export { CheckboxRoot } from "./Root";
export { CheckboxIndicator } from "./Indicator";

export type { CheckboxRootProps } from "./Root";
export type { CheckboxIndicatorProps } from "./Indicator";
export type { CheckboxStatus } from "./state";
