import { FieldProvider } from "./Provider";
import { FieldControl } from "./Control";
import { FieldDescription } from "./Description";
import { FieldError } from "./Error";
import { FieldLabel } from "./Label";

export const Field = Object.assign(FieldProvider, {
  Control: FieldControl,
  Description: FieldDescription,
  Error: FieldError,
  Label: FieldLabel,
});

export { useField } from "./contexts";

export { FieldProvider } from "./Provider";
export { FieldControl } from "./Control";
export { FieldDescription } from "./Description";
export { FieldError } from "./Error";
export { FieldLabel } from "./Label";

export type { FieldProps } from "./Provider";
export type { FieldControlProps } from "./Control";
export type { FieldDescriptionProps } from "./Description";
export type { FieldErrorProps } from "./Error";
export type { FieldLabelProps } from "./Label";
