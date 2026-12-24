import { createContext, useContext } from "react";

type TableContextType = {
  hoverable: boolean;
  reset: boolean;
};

type TableHeaderContextType = {
  sticky: boolean;
};

type TableBodyContextType = {
  isLoading: boolean;
  striped: boolean;
};

export const TableContext = createContext<TableContextType | undefined>(
  undefined,
);
export const TableHeaderContext = createContext<
  TableHeaderContextType | undefined
>(undefined);
export const TableBodyContext = createContext<TableBodyContextType | undefined>(
  undefined,
);

export function useTableInternal(componentName: string) {
  const ctx = useContext(TableContext);

  if (!ctx) {
    throw new Error(
      `[WonDesign UI] Table${componentName} must be used inside <Table>.`,
    );
  }
  return ctx;
}
