import { SwitchRoot } from "./Root";
import { SwitchThumb } from "./Thumb";

export const Switch = Object.assign(SwitchRoot, {
  Thumb: SwitchThumb,
});

export { useSwitch } from "./contexts";

export { SwitchRoot } from "./Root";
export { SwitchThumb } from "./Thumb";

export type { SwitchRootProps } from "./Root";
export type { SwitchThumbProps } from "./Thumb";
