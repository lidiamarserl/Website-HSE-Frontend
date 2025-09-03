import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";
import { useState, useEffect, useMemo } from "react";
import { DocumentService, AreaService, CategoryService } from "../../api";
import TablePagination from "@mui/material/TablePagination";
import { useWindowSize } from "react-use";
import { TableFooter } from "@mui/material";


export default function SumDocuments() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [areas, setAreas] = useState<Area[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [page, setPage] = useState(1);
  const { width } = useWindowSize();
  const [rowsPerPage, setRowsPerPage] = useState(width < 640 ? 3 : 5);

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value));
    setPage(0);
  };

  // Memoized counts untuk optimasi performa
  const categoryStats = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return categories.map((category) => {
      const categoryDocs = documents.filter(
        (doc) => doc.id_category === category.id
      );

      const incomplete = categoryDocs.filter(
        (doc) => !doc.exp_date || !doc.posting_date
      ).length;

      const expired = categoryDocs.filter((doc) => {
        if (!doc.exp_date) return false;
        const expDate = new Date(doc.exp_date);
        expDate.setHours(0, 0, 0, 0);
        return expDate < today;
      }).length;

      const uptodate = categoryDocs.filter((doc) => {
        if (!doc.exp_date) return false;
        const update = new Date(doc.exp_date);
        update.setHours(0, 0, 0, 0);
        return update >= today;
      }).length;

      return {
        category,
        incomplete,
        expired,
        uptodate,
        total: categoryDocs.length,
      };

    });
  }, [categories, documents]);

  const totalIncomplete = useMemo(
    () =>
      categoryStats.reduce((acc, { incomplete }) => acc + incomplete, 0),
    [categoryStats]
  );

  const totalExpired = useMemo(
    () => categoryStats.reduce((acc, { expired }) => acc + expired, 0),
    [categoryStats]
  );

  const totalUptodate = useMemo(
    () =>
      categoryStats.reduce((acc, { uptodate }) => acc + uptodate, 0),
    [categoryStats]
  );




  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [docs, areasData, categoriesData] = await Promise.all([
          DocumentService.getAll(),
          AreaService.getAll(),
          CategoryService.getAll(),
        ]);

        setDocuments(docs);
        setAreas(areasData);
        setCategories(categoriesData);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unknown error occurred"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  useEffect(() => {
    setRowsPerPage(width < 640 ? 3 : 5);
  }, [width]);

  // useEffect(() => {
  //   const fetchDocuments = async () => {
  //     try {
  //       // const response = await fetch('http://localhost:3000/api/documents');
  //       const data = await DocumentService.getAll();

  //       // if (!response.ok) {
  //       //   throw new Error('Failed to fetch documents');
  //       // }

  //       // const data = await response.json();
  //       setDocuments(data);
  //     } catch (err) {
  //       setError(err instanceof Error ? err.message : 'An unknown error occurred');
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchDocuments();
  // }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  const getStatus = (idStatus: number): "Done" | "On Going" | "Canceled" => {
    switch (idStatus) {
      case 6:
        return "Done";
      case 2:
        return "On Going";
      case 3:
        return "Canceled";
      default:
        return "On Going";
    }
  };

  const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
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

  const getAreaName = (areaId: number | null): string => {
    if (!areaId) return "-";

    const area = areas.find((a) => a.id === areaId);
    return area ? area.name : "Area tidak ditemukan";
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Table Category Document
          </h3>
        </div>
        <TablePagination
          rowsPerPageOptions={[3, 5, 10, 25, 100]}
          component="div"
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
          count={categoryStats.length} // Changed from categoryDocs.length to categoryStats.length
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </div>

      <div
        className="max-w-full overflow-x-auto"
        style={{
          maxHeight: "calc(55vh - 20px)",
          overflowY: "auto",
          overflowX: "auto",
          scrollbarWidth: "thin",
        }}
      >

        <Table>
          {/* Table Header */}
          <TableHeader className="border-gray-100 dark:border-gray-800 border-y sticky top-0 bg-white dark:bg-white/[0.03]">
            <TableRow>
              <TableCell
                isHeader
                className="py-1 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Document
              </TableCell>
              <TableCell
                isHeader
                className="py-1 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Incomplete 
                <Badge color="warning" className="py-1 text-gray-500 text-theme-xs">
                  ({totalIncomplete})
                </Badge>
              </TableCell>
              <TableCell
                isHeader
                className="py-1 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                UptoDate
                <Badge color="success" className="py-1 text-gray-500 text-theme-xs">
                  ({totalUptodate})
                </Badge>
              </TableCell>
              <TableCell
                isHeader
                className="py-1 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Expired
                <Badge color="error" className="py-1 text-gray-500 text-theme-xs">
                  ({totalExpired})
                </Badge>
              </TableCell>
              {/* <TableCell
                isHeader
                className="py-1 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Cost
              </TableCell> */}
            </TableRow>
          </TableHeader>

          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {categoryStats
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .sort((a, b) => a.category.name.localeCompare(b.category.name))
              .map(({ category, incomplete, expired, uptodate, total }) => (
                <TableRow
                  key={category.id}
                  className=""
                  hover
                  role="checkbox"
                  tabIndex={-1}
                >
                  <TableCell className="py-1">
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="text-gray-800 text-theme-sm dark:text-white/90">
                          {category.name}
                        </p>
                        {/* <span className="text-gray-500 text-theme-xs dark:text-gray-400">
                        {getAreaName(document.id_area)}
                      </span> */}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-1 text-gray-500 text-theme-sm dark:text-gray-400">
                    <Badge color={incomplete > 0 ? "warning" : "black"}>
                      {incomplete}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-1 text-gray-500 text-theme-sm dark:text-gray-400">
                    <Badge color={uptodate > 0 ? "success" : "black"}>
                      {uptodate}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-1 text-gray-500 text-theme-sm dark:text-gray-400">
                    <Badge color={expired > 0 ? "error" : "black"}>
                      {expired}
                    </Badge>
                  </TableCell>

                  {/* <TableCell className="py-1 text-gray-500 text-theme-sm dark:text-gray-400">
                      
                      </TableCell> */}
                </TableRow>
              ))}
          </TableBody>

          {/* <TableFooter className="border-gray-100 dark:border-gray-800 border-t sticky bottom-0 bg-white dark:bg-white/[0.03]">
            <TableRow>
              <TableCell colSpan={2} className="py-1 text-gray-500 text-theme-sm dark:text-gray-400">
                Total
              </TableCell>
              <TableCell className="py-1">
                <Badge color={totalIncomplete > 0 ? "warning" : "black"}>
                  {totalIncomplete}
                </Badge>
              </TableCell>
              <TableCell className="py-1">
                <Badge color={totalUptodate > 0 ? "success" : "black"}>
                  {totalUptodate}
                </Badge>
              </TableCell>
              <TableCell className="py-1">
                <Badge color={totalExpired > 0 ? "error" : "black"}>
                  {totalExpired}
                </Badge>
              </TableCell>
            </TableRow>
          </TableFooter> */}
          
        </Table>

        
      </div>
    </div>
  );
}
