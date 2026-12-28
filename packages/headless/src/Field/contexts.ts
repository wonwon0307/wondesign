import { createContext, useContext } from "react";

type FieldContextValue = {
  isDisabled: boolean;
  isInvalid: boolean;
  isReadOnly: boolean;
  isRequired: boolean;
  controlId: string;
  labelId: string;
  descriptionId: string | undefined;
  setDescriptionId: (id: string | undefined) => void;
  errorId: string | undefined;
  setErrorId: (id: string | undefined) => void;
};

export const FieldContext = createContext<FieldContextValue | null>(null);

export function useFieldInternal() {
  const context = useContext(FieldContext);

  if (!context) {
    throw new Error(
      "[WonDesign Headless] useField() must be used inside a Field Provider.",
    );
  }

  return context;
}

export function useField() {
  const { isDisabled, isInvalid, isReadOnly, isRequired } = useFieldInternal();

  return { isDisabled, isInvalid, isReadOnly, isRequired };
}
