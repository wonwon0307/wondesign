import { createContext, useContext } from "react";

import type { CheckboxStatus } from "./state";

type CheckboxContextValue = {
  isChecked: boolean;
  indeterminate: boolean;
  status: CheckboxStatus;
  toggle: () => void;
  isDisabled: boolean;
  isInvalid: boolean;
  isRequired: boolean;
  isReadOnly: boolean;
};

export const CheckboxContext = createContext<CheckboxContextValue | null>(null);

export function useCheckbox() {
  const context = useContext(CheckboxContext);

  if (!context) {
    throw new Error(
      "[WonDesign Headless] useCheckbox() must be used inside a Checkbox component.",
    );
  }

  return context;
}
