import { useContext } from "react";
import { clsx } from "clsx";

import { TableHeaderContext, useTableInternal } from "./contexts";
import { styles } from "./styles.css";

export interface TableHeadProps extends Omit<
  React.ComponentProps<"th">,
  "align" | "valign" | "width" | "height"
> {
  align?: "left" | "center" | "right";
}

export function TableHead({
  children,
  align = "left",
  scope,
  className,
  ...rest
}: Readonly<TableHeadProps>) {
  const { reset } = useTableInternal("Head");
  const header = useContext(TableHeaderContext);

  return (
    <th
      {...rest}
      scope={scope ?? (header ? "col" : "row")}
      className={clsx(
        styles.cell({ align, reset }),
        styles.head({ reset, sticky: Boolean(header?.sticky) }),
        className,
      )}
    >
      {children}
    </th>
  );
}
