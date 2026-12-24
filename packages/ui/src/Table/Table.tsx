import { useMemo } from "react";
import { clsx } from "clsx";

import { TableContext } from "./contexts";
import { styles } from "./styles.css";

export interface TableProps
  extends
    React.HTMLAttributes<HTMLTableElement>,
    React.RefAttributes<HTMLTableElement> {
  size?: "small" | "medium" | "large";
  hoverable?: boolean;
  layout?: "auto" | "fixed";
  reset?: boolean;
}

export function Table({
  children,
  size = "medium",
  hoverable = false,
  layout = "auto",
  reset = false,
  className,
  ...rest
}: Readonly<TableProps>) {
  const value = useMemo(() => ({ hoverable, reset }), [hoverable, reset]);

  return (
    <TableContext.Provider value={value}>
      <table
        {...rest}
        className={clsx(styles.table({ layout, reset }), className)}
        data-size={size}
      >
        {children}
      </table>
    </TableContext.Provider>
  );
}
