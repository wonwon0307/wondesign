import { FieldProvider } from "@/Field/Provider";
import { FieldDescription } from "@/Field/Description";
import { FieldError } from "@/Field/Error";
import { FieldLabel } from "@/Field/Label";
import { MultiListboxProvider, type MultiListboxProps } from "@/Listbox/Multi";
import {
  SingleListboxProvider,
  type SingleListboxProps,
} from "@/Listbox/Single";
import { ListboxContent } from "@/Listbox/Content";
import { ListboxItem } from "@/Listbox/Item";

export function TestMultiComponent({
  loop = false,
  ...props
}: Omit<MultiListboxProps<string>, "children"> & { loop?: boolean }) {
  return (
    <MultiListboxProvider {...props}>
      <ListboxContent loop={loop} data-testid="content">
        <ListboxItem option="option1">Option 1</ListboxItem>
        <ListboxItem option="option2">Option 2</ListboxItem>
      </ListboxContent>
    </MultiListboxProvider>
  );
}

export function TestSingleComponent({
  loop = false,
  ariaLabel,
  ...props
}: Omit<SingleListboxProps<string>, "children"> & {
  loop?: boolean;
  ariaLabel?: string;
}) {
  return (
    <SingleListboxProvider {...props}>
      <ListboxContent loop={loop} aria-label={ariaLabel} data-testid="content">
        <ListboxItem option="option1">Option 1</ListboxItem>
        <ListboxItem option="option2">Option 2</ListboxItem>
        <ListboxItem option="option3">Option 3</ListboxItem>
      </ListboxContent>
    </SingleListboxProvider>
  );
}

export function TestFieldComponent({
  isDisabled = false,
  isInvalid = false,
  isReadOnly = false,
  isRequired = false,
  ariaLabel,
  ...rest
}: Omit<SingleListboxProps<string>, "children"> & {
  ariaLabel?: string;
}) {
  return (
    <FieldProvider
      isDisabled={isDisabled}
      isInvalid={isInvalid}
      isReadOnly={isReadOnly}
      isRequired={isRequired}
    >
      <FieldLabel>Field Label</FieldLabel>
      <TestSingleComponent {...rest} ariaLabel={ariaLabel} />
      <FieldDescription>Field Description</FieldDescription>
      <FieldError>Field Error</FieldError>
    </FieldProvider>
  );
}

export function TestMultiFieldComponent({
  isDisabled = false,
  isInvalid = false,
  isReadOnly = false,
  isRequired = false,
  ...rest
}: Readonly<Omit<MultiListboxProps<string>, "children">>) {
  return (
    <FieldProvider
      isDisabled={isDisabled}
      isInvalid={isInvalid}
      isReadOnly={isReadOnly}
      isRequired={isRequired}
    >
      <FieldLabel>Field Label</FieldLabel>
      <TestMultiComponent {...rest} />
      <FieldDescription>Field Description</FieldDescription>
      <FieldError>Field Error</FieldError>
    </FieldProvider>
  );
}
