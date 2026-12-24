import { CheckboxRoot, type CheckboxRootProps } from "@/Checkbox/Root";
import { CheckboxIndicator } from "@/Checkbox/Indicator";
import { FieldProvider } from "@/Field/Provider";
import { FieldDescription } from "@/Field/Description";
import { FieldError } from "@/Field/Error";
import { FieldLabel } from "@/Field/Label";

export function TestComponent(props: Omit<CheckboxRootProps, "children">) {
  return (
    <CheckboxRoot {...props} data-testid="checkbox">
      <CheckboxIndicator data-testid="indicator" keepMounted />
    </CheckboxRoot>
  );
}

export function TestFieldComponent(props: Omit<CheckboxRootProps, "children">) {
  return (
    <FieldProvider>
      <FieldLabel>Checkbox Label</FieldLabel>
      <FieldDescription>Checkbox Description</FieldDescription>
      <FieldError>Checkbox Error</FieldError>
      <CheckboxRoot {...props} data-testid="checkbox">
        <CheckboxIndicator data-testid="indicator" keepMounted />
      </CheckboxRoot>
    </FieldProvider>
  );
}
