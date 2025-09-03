import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";
import { useState, useEffect, useMemo } from "react";
import {
  AreaService,
  CategoryService,
  DocumentFileService,
  DocumentService,
  InstitutionService,
  LocationService,
  ModelService,
  PICService,
  RoleService,
  SeriesService,
  StatusService,
  VendorService,
} from "../../api";
// import { TableFooter } from "@mui/material";
import TablePagination from "@mui/material/TablePagination";
import { useWindowSize } from "react-use";

export default function LogDocuments() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [areas, setAreas] = useState<Area[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [documentFiles, setDocumentFiles] = useState<DocumentFile[]>([]);
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [models, setModels] = useState<Model[]>([]);
  const [pics, setPics] = useState<PIC[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [series, setSeries] = useState<Series[]>([]);
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const { width } = useWindowSize();
  const [rowsPerPage, setRowsPerPage] = useState(width < 640 ? 5 : 20);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [
          docs,
          areasData,
          categoriesData,
          institutionsData,
          modelsData,
          picsData,
          seriesData,
          statusesData,
          vendorsData,
        ] = await Promise.all([
          DocumentService.getAll(),
          AreaService.getAll(),
          CategoryService.getAll(),
          InstitutionService.getAll(),
          ModelService.getAll(),
          PICService.getAll(),
          SeriesService.getAll(),
          StatusService.getAll(),
          VendorService.getAll(),
        ]);

        setDocuments(docs);
        setAreas(areasData);
        setCategories(categoriesData);
        setInstitutions(institutionsData);
        setModels(modelsData);
        setPics(picsData);
        setSeries(seriesData);
        setStatuses(statusesData);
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

  // let docStatus = "";
  //   if (!document.exp_date || !document.posting_date) {
  //     docStatus = "Incomplete";
  //   } else {
  //     const today = new Date();
  //     today.setHours(0, 0, 0, 0);
  //     const expDate = new Date(document.exp_date);
  //     expDate.setHours(0, 0, 0, 0);
  //     docStatus = expDate < today ? "Expired" : "UpToDate";
  //   }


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
  
  const getCategoryName = (id: number) => categories.find(c => c.id === id)?.name || "---";
  const getInstitutionName = (id: number) => institutions.find(i => i.id === id)?.name || "---";
  const getModelName = (id: number) => models.find(m => m.id === id)?.name || "---";
  const getSeriesName = (id: number) => series.find(s => s.id === id)?.name || "---";
  const getAreaName = (id: number) => areas.find(a => a.id === id)?.name || "---";
  const getPicName = (id: number) => pics.find(p => p.id === id)?.name || "---";
  const getStatusName = (id: number) => statuses.find(s => s.id === id)?.name || "---";
  const getVendorName = (id: number) => vendors.find(v => v.id === id)?.name || "---";
  const getLocationName = (id: number) => locations.find(l => l.id === id)?.name || "---";

  const getDocumentStatus = (doc: Document) => {
    if (!doc.exp_date) return "Incomplete";

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expDate = new Date(doc.exp_date);
    expDate.setHours(0, 0, 0, 0);

    return expDate < today ? "Expired" : "Up to Date";
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Table List Document
          </h3>
          
        </div>
        <TablePagination
            rowsPerPageOptions={[5, 10, 20, 100, 200]}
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
            // count={DocumentService.length}
            count={documents.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
      </div>
      <div className="max-w-full overflow-x-auto"
      style={{
          maxHeight: "calc(100vh - 20px)",
          overflowY: "auto",
          overflowX: "auto",
          scrollbarWidth: "thin",
        }}
      >
        <Table className="table-auto">
          {/* Table Header */}
          
          <TableHeader className="border-gray-100 dark:border-gray-800 border-y ">
            <TableRow className="bg-gray-50 dark:bg-gray-800">
              <TableCell
                isHeader
                className=" py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[280px] max-w-[400px]"
              >
                Document
                
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[180px] max-w-[200px]"
              >

                

                Institution
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[150px] max-w-[200px]"
              >
                Name/Model
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[150px] max-w-[200px]"
              >
                No Series/Bagian
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[100px] max-w-[200px]"
              >
                Capacity
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[70px] max-w-[200px]"
              >
                Area
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[150px] max-w-[200px]"
              >
                Post Date
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[150px] max-w-[200px]"
              >
                Exp Date
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[100px] max-w-[200px]"
              >
                Status
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[150px] max-w-[200px]"
              >
                Description
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[100px] max-w-[200px]"
              >
                PIC
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[100px] max-w-[200px]"
              >
                Notes
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[150px] max-w-[200px]"
              >
                No PR
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[150px] max-w-[200px]"
              >
                PR Date
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[150px] max-w-[200px]"
              >
                PJK3/Vendor
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[150px] max-w-[200px]"
              >
                Cost
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[150px] max-w-[200px]"
              >
                Location
              </TableCell>
            </TableRow>
          </TableHeader>
          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {documents
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((document, index) => (
                <TableRow key={document.id}
                className={`${index % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-800'}`}
                >
                  {/* 1. Category Name */}
                  <TableCell className="pl-1 py-1 border-r border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                          {getCategoryName(document.id_category)}
                        </p>
                        <span className="text-gray-500 text-theme-xs dark:text-gray-400">
                          {document.no_document}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  {/* 2. Institution Name */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                  {getInstitutionName(document.id_institution)}
                  </TableCell>

                  {/* 3. Model Name */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                  {getModelName(document.id_model)}
                  </TableCell>

                  {/* 4. Series Name */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                  {getSeriesName(document.id_series)}
                  </TableCell>

                  {/* 5. Capacity */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {document.capacity || "---"}
                  </TableCell>

                  {/* 6. Area Name */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {getAreaName(document.id_area)}
                  </TableCell>

                  {/* 7. Post Date */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {document.posting_date
                      ? formatDate(document.posting_date)
                      : "---"}
                  </TableCell>

                  {/* 8. Exp Date */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {document.exp_date
                      ? formatDate(document.exp_date)
                      : "---"}
                  </TableCell>

                  {/* 9. Document Status (Incomplete/Expired/Up to Date) */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    <Badge
                      color={
                        getDocumentStatus(document) === "Incomplete"
                          ? "warning"
                          : getDocumentStatus(document) === "Expired"
                          ? "error"
                          : "success"
                      }
                    >
                      {getDocumentStatus(document)}
                    </Badge>
                  </TableCell>

                  {/* 10. Description */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {document.description || "---"}
                  </TableCell>

                  {/* 11. PIC Name */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {getPicName(document.id_pic)}
                  </TableCell>

                  {/* 12. Status Name */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {getStatusName(document.id_status)}
                  </TableCell>

                  {/* 13. No PR */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {document.no_pr || "---"}
                  </TableCell>

                  {/* 14. PR Date */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {document.pr_date ? formatDate(document.pr_date) : "---"}
                  </TableCell>

                  {/* 15. Vendor Name */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {getVendorName(document.id_vendor)}
                  </TableCell>

                  {/* 16. Cost */}
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {document.cost
                      ? `Rp${document.cost.toLocaleString()}`
                      : "---"}
                  </TableCell>
                  <TableCell className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {getLocationName(document.id_location)}
                  </TableCell>
                </TableRow>

              )
              )

            }





          </TableBody>
        </Table>
      </div>
    </div>
  );
}
