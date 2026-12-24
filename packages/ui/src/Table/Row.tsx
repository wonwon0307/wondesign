import { useContext } from "react";
import { clsx } from "clsx";

import { TableBodyContext, useTableInternal } from "./contexts";
import { styles } from "./styles.css";

export interface TableRowProps extends React.ComponentProps<"tr"> {
  isSelected?: boolean;
  isDisabled?: boolean;
}

export function TableRow({
  children,
  isSelected = false,
  isDisabled = false,
  className,
  ...rest
}: Readonly<TableRowProps>) {
  const { hoverable, reset } = useTableInternal("Row");
  const bodyCtx = useContext(TableBodyContext);
  const styled = !reset && Boolean(bodyCtx);

  const striped = styled && bodyCtx?.striped;
  const selected = styled && isSelected;
  const isHoverable = styled && hoverable && !isDisabled;
  const dimmed = styled && (isDisabled || bodyCtx?.isLoading);

  return (
    <tr
      {...rest}
      className={clsx(
        styles.row({
          striped,
          selected,
          hoverable: isHoverable,
          dimmed,
        }),
        className,
      )}
      aria-disabled={isDisabled || undefined}
      data-disabled={isDisabled || undefined}
      data-selected={isSelected || undefined}
    >
      {children}
    </tr>
  );
}
