import { clsx } from "clsx";

import { useTableInternal } from "./contexts";
import { styles } from "./styles.css";

export interface TableCellProps extends Omit<
  React.ComponentProps<"td">,
  "align" | "valign" | "width" | "height" | "abbr"
> {
  align?: "left" | "center" | "right";
}

export function TableCell({
  children,
  align = "left",
  className,
  ...rest
}: Readonly<TableCellProps>) {
  const { reset } = useTableInternal("Cell");

  return (
    <td {...rest} className={clsx(styles.cell({ align, reset }), className)}>
      {children}
    </td>
  );
}
