import { CheckboxRoot, type CheckboxRootProps } from "@/Checkbox/Root";
import { CheckboxIndicator } from "@/Checkbox/Indicator";
import { FieldProvider } from "@/Field/Provider";
import { FieldDescription } from "@/Field/Description";
import { FieldError } from "@/Field/Error";
import { FieldLabel } from "@/Field/Label";

export function TestComponent(
  props: Readonly<Omit<CheckboxRootProps, "children">>,
) {
  return (
    <CheckboxRoot {...props} data-testid="checkbox">
      <CheckboxIndicator data-testid="indicator" keepMounted />
    </CheckboxRoot>
  );
}

export function TestFieldComponent({
  isDisabled = false,
  isInvalid = false,
  isReadOnly = false,
  isRequired = false,
  ...rest
}: Readonly<Omit<CheckboxRootProps, "children">>) {
  return (
    <FieldProvider
      isDisabled={isDisabled}
      isInvalid={isInvalid}
      isReadOnly={isReadOnly}
      isRequired={isRequired}
    >
      <FieldLabel>Checkbox Label</FieldLabel>
      <FieldDescription>Checkbox Description</FieldDescription>
      <FieldError>Checkbox Error</FieldError>
      <CheckboxRoot {...rest} data-testid="checkbox">
        <CheckboxIndicator data-testid="indicator" keepMounted />
      </CheckboxRoot>
    </FieldProvider>
  );
}
