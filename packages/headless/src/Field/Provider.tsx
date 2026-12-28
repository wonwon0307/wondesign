import { useId, useMemo, useState } from "react";

import { FieldContext } from "./contexts";

export interface FieldProps {
  children: React.ReactNode;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
}

export function FieldProvider({
  children,
  isDisabled = false,
  isInvalid = false,
  isReadOnly = false,
  isRequired = false,
}: Readonly<FieldProps>) {
  const controlId = useId();
  const labelId = useId();
  const [descriptionId, setDescriptionId] = useState<string>();
  const [errorId, setErrorId] = useState<string>();

  const value = useMemo(
    () => ({
      isDisabled,
      isInvalid,
      isReadOnly,
      isRequired,
      controlId,
      labelId,
      descriptionId,
      setDescriptionId,
      errorId,
      setErrorId,
    }),
    [
      isDisabled,
      isInvalid,
      isReadOnly,
      isRequired,
      controlId,
      labelId,
      descriptionId,
      errorId,
    ],
  );

  return (
    <FieldContext.Provider value={value}>{children}</FieldContext.Provider>
  );
}
