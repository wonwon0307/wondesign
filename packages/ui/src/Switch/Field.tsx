import { FieldProvider } from "@wondesign/headless/Field";

import { FieldDescription } from "@/Field/Description";
import { FieldError } from "@/Field/Error";
import { FieldLabel } from "@/Field/Label";
import { SwitchRoot } from "./Root";
import { SwitchThumb } from "./Thumb";
import { styles } from "./styles.css";

export interface SwitchFieldProps {
  isChecked?: boolean;
  onCheckedChange?: (isChecked: boolean) => void;
  defaultChecked?: boolean;
  name?: string;
  value?: string;
  form?: string;
  label: string;
  description?: string;
  error?: string;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  size?: "small" | "medium" | "large";
  color?: string;
}

export function SwitchField({
  isChecked,
  onCheckedChange,
  defaultChecked = false,
  name,
  value,
  form,
  label,
  description,
  error,
  isDisabled = false,
  isReadOnly = false,
  size = "medium",
  color,
}: Readonly<SwitchFieldProps>) {
  return (
    <FieldProvider isDisabled={isDisabled} isReadOnly={isReadOnly}>
      <div className={styles.wrapper}>
        <SwitchRoot
          isChecked={isChecked}
          onCheckedChange={onCheckedChange}
          defaultChecked={defaultChecked}
          name={name}
          value={value}
          form={form}
          size={size}
          color={color}
          className={styles.switchEl}
        >
          <SwitchThumb />
        </SwitchRoot>
        <FieldLabel size={size} className={styles.label}>
          {label}
        </FieldLabel>
        {error ? (
          <FieldError size={size} className={styles.description}>
            {error}
          </FieldError>
        ) : (
          description && (
            <FieldDescription
              size={size}
              tone="muted"
              className={styles.description}
            >
              {description}
            </FieldDescription>
          )
        )}
      </div>
    </FieldProvider>
  );
}
