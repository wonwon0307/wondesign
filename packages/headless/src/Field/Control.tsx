import { AsChild } from "@/AsChild/AsChild";
import { useFieldInternal } from "./contexts";

export interface FieldControlProps {
  children: React.ReactNode;
}

export function FieldControl({ children }: Readonly<FieldControlProps>) {
  const {
    isDisabled,
    isInvalid,
    isRequired,
    controlId,
    descriptionId,
    errorId,
  } = useFieldInternal();

  const ariaDescribedBy =
    [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <AsChild
      id={controlId}
      aria-describedby={ariaDescribedBy}
      aria-disabled={isDisabled || undefined}
      aria-required={isRequired || undefined}
      aria-invalid={isInvalid || undefined}
      data-disabled={isDisabled || undefined}
      data-required={isRequired || undefined}
      data-invalid={isInvalid || undefined}
    >
      {children}
    </AsChild>
  );
}
