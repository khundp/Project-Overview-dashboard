import React from "react";
import { useTable, useSortBy, usePagination } from "react-table";
import {
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableRow,
  TableSortLabel,
  TableContainer,
  Paper,
  Button
} from "@mui/material";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function DataTable({ data }) {
  const columns = React.useMemo(
    () => [
      { Header: "Project Name", accessor: "Project Name" },
      { Header: "State", accessor: "State" },
      { Header: "Thematic Area", accessor: "Thematic Area" },
      { Header: "Start Date", accessor: "Start Date" },
      { Header: "End Date", accessor: "End Date" },
      {
        Header: "Funding (USD)",
        accessor: (row) => parseFloat(row["UNDP Contribution (USD)"]) || 0
      },
      {
        Header: "Total Beneficiaries",
        accessor: (row) => {
          const male = parseInt(row["Male Beneficiaries"]) || 0;
          const female = parseInt(row["Female Beneficiaries"]) || 0;
          return male + female;
        }
      },
      { Header: "Male Beneficiaries", accessor: (row) => parseInt(row["Male Beneficiaries"]) || 0 },
      { Header: "Female Beneficiaries", accessor: (row) => parseInt(row["Female Beneficiaries"]) || 0 },
      { Header: "Status", accessor: "Status" },
    ],
    []
  );

  const tableInstance = useTable({ columns, data }, useSortBy, usePagination);
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } = tableInstance;

  // Export function
  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Report");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "Report.xlsx");
  };

  return (
    <div>
      <Button
        variant="contained"
        color="primary"
        onClick={exportExcel}
        style={{ marginBottom: 20 }}
      >
        Export to Excel
      </Button>

      <TableContainer component={Paper} style={{ marginTop: 10 }}>
        <Table {...getTableProps()}>
          <TableHead>
            {headerGroups.map((headerGroup) => (
              <TableRow {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <TableCell {...column.getHeaderProps(column.getSortByToggleProps())}>
                    {column.render("Header")}
                    <TableSortLabel
                      active={column.isSorted}
                      direction={column.isSortedDesc ? "desc" : "asc"}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableHead>

          <TableBody {...getTableBodyProps()}>
            {rows.map((row) => {
              prepareRow(row);
              return (
                <TableRow {...row.getRowProps()}>
                  {row.cells.map((cell) => (
                    <TableCell {...cell.getCellProps()}>
                      {cell.render("Cell")}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
