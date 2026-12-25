import { createContext, useContext } from "react";

type SwitchContextType = {
  isChecked: boolean;
  toggle: () => void;
  isDisabled: boolean;
  isReadOnly: boolean;
};

export const SwitchContext = createContext<SwitchContextType | null>(null);

export function useSwitch() {
  const context = useContext(SwitchContext);

  if (!context) {
    throw new Error(
      "[WonDesign Headless] useSwitch() must be used inside a Switch component.",
    );
  }

  return context;
}
