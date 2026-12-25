import { FieldProvider } from "@wondesign/headless/Field";

import { FieldDescription } from "@/Field/Description";
import { FieldError } from "@/Field/Error";
import { FieldLabel } from "@/Field/Label";
import { CheckboxRoot } from "./Root";
import { CheckboxIndicator } from "./Indicator";
import { styles } from "./styles.css";

export interface CheckboxFieldProps {
  isChecked?: boolean;
  onCheckedChange?: (isChecked: boolean) => void;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  name?: string;
  value?: string;
  form?: string;
  label: string;
  description?: string;
  error?: string;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  size?: "small" | "medium" | "large";
  color?: string;
}

export function CheckboxField({
  isChecked,
  onCheckedChange,
  defaultChecked = false,
  indeterminate = false,
  name,
  value,
  form,
  label,
  description,
  error,
  isDisabled = false,
  isInvalid = false,
  isReadOnly = false,
  isRequired = false,
  size = "medium",
  color,
}: Readonly<CheckboxFieldProps>) {
  const finalIsInvalid = isInvalid || Boolean(error);

  return (
    <FieldProvider
      isDisabled={isDisabled}
      isInvalid={finalIsInvalid}
      isReadOnly={isReadOnly}
      isRequired={isRequired}
    >
      <div className={styles.wrapper}>
        <CheckboxRoot
          isChecked={isChecked}
          onCheckedChange={onCheckedChange}
          defaultChecked={defaultChecked}
          indeterminate={indeterminate}
          name={name}
          value={value}
          form={form}
          className={styles.fieldIndicator}
        >
          <CheckboxIndicator size={size} color={color} />
        </CheckboxRoot>
        <FieldLabel size={size} className={styles.label}>
          {label}
        </FieldLabel>
        {description && (
          <FieldDescription
            size={size}
            tone="muted"
            className={styles.description}
          >
            {description}
          </FieldDescription>
        )}
        {error && (
          <FieldError size={size} className={styles.error}>
            {error}
          </FieldError>
        )}
      </div>
    </FieldProvider>
  );
}
