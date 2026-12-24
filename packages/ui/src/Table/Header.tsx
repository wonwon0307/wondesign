import { useMemo } from "react";

import { TableHeaderContext, useTableInternal } from "./contexts";

export interface TableHeaderProps extends React.ComponentProps<"thead"> {
  sticky?: boolean;
}

export function TableHeader({
  children,
  sticky = false,
  ...rest
}: Readonly<TableHeaderProps>) {
  useTableInternal("Header");
  const value = useMemo(() => ({ sticky }), [sticky]);

  return (
    <TableHeaderContext value={value}>
      <thead {...rest}>{children}</thead>
    </TableHeaderContext>
  );
}
