import { SwitchRoot, type SwitchRootProps } from "@/Switch/Root";
import { SwitchThumb } from "@/Switch/Thumb";
import { FieldProvider } from "@/Field/Provider";
import { FieldDescription } from "@/Field/Description";
import { FieldError } from "@/Field/Error";
import { FieldLabel } from "@/Field/Label";

export function TestComponent(props: Omit<SwitchRootProps, "children">) {
  return (
    <SwitchRoot {...props} data-testid="switch">
      <SwitchThumb data-testid="thumb" />
    </SwitchRoot>
  );
}

export function TestFieldComponent({
  isDisabled = false,
  isInvalid = false,
  isReadOnly = false,
  isRequired = false,
  ...rest
}: Omit<SwitchRootProps, "children"> & {
  isInvalid?: boolean;
  isRequired?: boolean;
}) {
  return (
    <FieldProvider
      isDisabled={isDisabled}
      isReadOnly={isReadOnly}
      isInvalid={isInvalid}
      isRequired={isRequired}
    >
      <FieldLabel>Switch Label</FieldLabel>
      <SwitchRoot {...rest} data-testid="switch">
        <SwitchThumb data-testid="thumb" />
      </SwitchRoot>
      <FieldDescription>Switch Description</FieldDescription>
      <FieldError>Switch Error</FieldError>
    </FieldProvider>
  );
}
