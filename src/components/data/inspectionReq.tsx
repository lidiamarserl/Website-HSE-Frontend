import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";
import { useState, useEffect, useMemo } from "react";
import { InspectionService, VendorService } from "../../api";
// import { TableFooter } from "@mui/material";
import TablePagination from "@mui/material/TablePagination";
import { useWindowSize } from "react-use";

export default function Inspection() {
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const { width } = useWindowSize();
  const [rowsPerPage, setRowsPerPage] = useState(width < 640 ? 5 : 20);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [inspectionData, vendorsData] = await Promise.all([
          InspectionService.getAll(),
          VendorService.getAll(),
        ]);

        setInspections(inspectionData);
        setVendors(vendorsData);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unknown error occurred"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  useEffect(() => {
    setRowsPerPage(width < 640 ? 5 : 20);
  }, [width]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }
  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value));
    setPage(0);
  };

  const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      // day: "numeric",
    };
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return;
      }
      return date.toLocaleDateString("id-ID", options);
    } catch (error) {
      console.error("Error formatting date:", error);
      return dateString; // Return the original string if parsing fails
    }
  };

  const getVendorName = (id: number) =>
    vendors.find((v) => v.id === id)?.name || "-N/A-";

  const toTitleCase = (str: string) => {
    if (!str) return str;
    return str.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Tabel Data Permintaan Riksa Uji
          </h3>
        </div>
        <TablePagination
          sx={{
            fontFamily: '"Outfit", sans-serif',
            fontWeight: 'bold',
            fontSize: '0.75rem',
            color: '#6b7280',
            '& .MuiTablePagination-selectLabel': {
              fontFamily: '"Outfit", sans-serif',
            },
            '& .MuiTablePagination-displayedRows': {
              fontFamily: '"Outfit", sans-serif',
            },
            '& .MuiTablePagination-actions': {
              fontFamily: '"Outfit", sans-serif',
            }
          }}
          rowsPerPageOptions={[5, 10, 20, 100, 200]}
          component="div"
          // count={DocumentService.length}
          count={inspections.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
        
      </div>

      
      <div className="max-w-full overflow-x-auto">
        <Table className="table-auto">
          {/* Table Header */}
          <TableHeader className="border-gray-100 dark:border-gray-800 border-y ">
            <TableRow className="bg-gray-50 dark:bg-gray-800">
              <TableCell
                isHeader
                className=" py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[300px] max-w-[400px]"
              >
                Document
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[100px] max-w-[200px]"
              >
                Date
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[200px] max-w-[200px]"
              >
                Vendor
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[100px] max-w-[200px]"
              >
                Cost
              </TableCell>
            </TableRow>
          </TableHeader>
          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {inspections
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((inspection, index) => (
                <TableRow
                  key={inspection.id}
                  className={`${
                    index % 2 === 0
                      ? "bg-white dark:bg-gray-900"
                      : "bg-gray-50 dark:bg-gray-800"
                  }`}
                >
                  <TableCell className="pl-1 py-1 border-r border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                          {toTitleCase(inspection.name)}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {inspection.date
                      ? toTitleCase(formatDate(inspection.date))
                      : "-"}
                  </TableCell>
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {toTitleCase(getVendorName(inspection.id_vendor))}
                    {getVendorName(inspection.id_vendor2) !== "-N/A-" &&
                      ` / ${toTitleCase(getVendorName(inspection.id_vendor2))}`}
                  </TableCell>
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {inspection.cost || "-N/A-"}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
