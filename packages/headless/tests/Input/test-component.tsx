import { FieldProvider } from "@/Field/Provider";
import { FieldDescription } from "@/Field/Description";
import { FieldError } from "@/Field/Error";
import { FieldLabel } from "@/Field/Label";
import { Input, type InputProps } from "@/Input/Input";

export function TestComponent(props: Omit<InputProps, "children">) {
  return <Input {...props} data-testid="input" />;
}

export function TestFieldComponent({
  isDisabled = false,
  isInvalid = false,
  isReadOnly = false,
  isRequired = false,
}: Omit<InputProps, "children">) {
  return (
    <FieldProvider
      isDisabled={isDisabled}
      isInvalid={isInvalid}
      isReadOnly={isReadOnly}
      isRequired={isRequired}
    >
      <FieldLabel>Label</FieldLabel>
      <Input data-testid="input" />
      <FieldDescription>Description</FieldDescription>
      <FieldError>Error</FieldError>
    </FieldProvider>
  );
}
