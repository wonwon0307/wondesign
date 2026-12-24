import { useMemo } from "react";

import { TableBodyContext, useTableInternal } from "./contexts";

export interface TableBodyProps extends React.ComponentProps<"tbody"> {
  isLoading?: boolean;
  striped?: boolean;
}

export function TableBody({
  children,
  isLoading = false,
  striped = false,
  ...rest
}: Readonly<TableBodyProps>) {
  useTableInternal("Body");

  const value = useMemo(() => ({ isLoading, striped }), [isLoading, striped]);

  return (
    <TableBodyContext.Provider value={value}>
      <tbody {...rest}>{children}</tbody>
    </TableBodyContext.Provider>
  );
}
