import { render } from "@testing-library/react";

import { Table } from "@/Table/Table";
import { TableHeader } from "@/Table/Header";
import { TableHead } from "@/Table/Head";
import { TableBody } from "@/Table/Body";
import { TableRow } from "@/Table/Row";
import { TableCell } from "@/Table/Cell";

interface Props {
  hoverable?: boolean;
  layout?: "auto" | "fixed";
  reset?: boolean;
}

function TestComponent({ hoverable, layout, reset }: Props) {
  return (
    <Table hoverable={hoverable} layout={layout} reset={reset}>
      <TableHeader>
        <TableRow>
          <TableHead>Header 1</TableHead>
          <TableHead>Header 2</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead>Body Head 1</TableHead>
          <TableHead>Body Head 2</TableHead>
        </TableRow>
        <TableRow>
          <TableCell colSpan={2}>Normal Row</TableCell>
        </TableRow>
        <TableRow isSelected>
          <TableCell colSpan={2}>Selected Row</TableCell>
        </TableRow>
        <TableRow isDisabled>
          <TableCell colSpan={2}>Disabled Row</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

describe("Table", () => {
  it("renders correctly", () => {
    const { getByText } = render(<TestComponent />);

    const normalRow = getByText("Normal Row").closest("tr");
    expect(normalRow).toBeTruthy();
    expect(normalRow?.dataset.selected).toBeUndefined();
    expect(normalRow?.dataset.disabled).toBeUndefined();

    const selectedRow = getByText("Selected Row").closest("tr");
    expect(selectedRow).toBeTruthy();
    expect(selectedRow?.dataset.selected).toBe("true");
    expect(selectedRow?.dataset.disabled).toBeUndefined();

    const disabledRow = getByText("Disabled Row").closest("tr");
    expect(disabledRow).toBeTruthy();
    expect(disabledRow?.dataset.selected).toBeUndefined();
    expect(disabledRow?.dataset.disabled).toBe("true");
  });

  it("respects hoverable and layout props on <Table>", () => {
    const { getByText } = render(<TestComponent hoverable layout="fixed" />);

    const table = getByText("Header 1").closest("table");
    expect(table).toBeTruthy();
    expect(table?.className).toContain("layout_fixed");

    // hoverable 일때, TableRow는 isDisabled가 아닌 이상 hover가 가능하다
    const normalRow = getByText("Normal Row").closest("tr");
    expect(normalRow).toBeTruthy();
    expect(normalRow?.className).toContain("hoverable_true");

    const disabledRow = getByText("Disabled Row").closest("tr");
    expect(disabledRow).toBeTruthy();
    expect(disabledRow?.className).not.toContain("hoverable");
  });

  it("respects the reset prop on <Table>", () => {
    const { getByText } = render(<TestComponent reset />);

    const table = getByText("Header 1").closest("table");
    expect(table).toBeTruthy();
    expect(table?.className).toContain("reset_true");

    const cell = getByText("Normal Row").closest("td");
    expect(cell).toBeTruthy();
    expect(cell?.className).toContain("reset_true");

    const head = getByText("Header 1").closest("th");
    expect(head).toBeTruthy();
    expect(head?.className).toContain("reset_true");
  });

  it("throws an error when Table components are used outside of a Table", () => {
    expect(() => {
      render(<TableHeader>Test</TableHeader>);
    }).toThrow("[WonDesign UI] TableHeader must be used inside <Table>.");
    expect(() => {
      render(<TableHead>Test</TableHead>);
    }).toThrow("[WonDesign UI] TableHead must be used inside <Table>.");
    expect(() => {
      render(<TableBody>Test</TableBody>);
    }).toThrow("[WonDesign UI] TableBody must be used inside <Table>.");
    expect(() => {
      render(<TableRow>Test</TableRow>);
    }).toThrow("[WonDesign UI] TableRow must be used inside <Table>.");
    expect(() => {
      render(<TableCell>Test</TableCell>);
    }).toThrow("[WonDesign UI] TableCell must be used inside <Table>.");
  });
});
