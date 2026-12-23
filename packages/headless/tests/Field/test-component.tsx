import { FieldProvider } from "@/Field/Provider";
import { FieldDescription } from "@/Field/Description";
import { FieldError } from "@/Field/Error";
import { FieldLabel } from "@/Field/Label";

interface Props {
  children: React.ReactNode;
  label: string;
  description: string;
  error: string;
}

export function TestComponent({
  children,
  label,
  description,
  error,
}: Readonly<Props>) {
  return (
    <FieldProvider>
      <FieldLabel>{label}</FieldLabel>
      <FieldDescription>{description}</FieldDescription>
      <FieldError>{error}</FieldError>
      {children}
    </FieldProvider>
  );
}
