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

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Table Document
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
      <div className="max-w-full overflow-x-auto">
        <Table className="table-auto">
          {/* Table Header */}
          <TableHeader className="border-gray-100 dark:border-gray-800 border-y">
            <TableRow>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Document
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >

                Institution
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Name/Model
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                No Series/Bagian
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Capacity
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Area
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Post Date
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Exp Date
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Status
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Description
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                PIC
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Notes
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                No PR
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                PR Date
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                PJK3/Vendor
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Cost
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Location
              </TableCell>
            </TableRow>
          </TableHeader>
          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {documents.map((document) => {
              const getCategoryName = () => {
                const category = categories.find(
                  (c) => c.id === document.id_category
                );
                return category?.name || "-N/A-";
              };

              const getInstitutionName = () => {
                const institution = institutions.find(
                  (i) => i.id === document.id_institution
                );
                return institution?.name || "-N/A-";
              };

              const getModelName = () => {
                const model = models.find((m) => m.id === document.id_model);
                return model?.name || "-N/A-";
              };

              const getSeriesName = () => {
                const seriesItem = series.find(
                  (s) => s.id === document.id_series
                );
                return seriesItem?.name || "-N/A-";
              };

              const getAreaName = () => {
                const area = areas.find((a) => a.id === document.id_area);
                return area?.name || "-N/A-";
              };

              const getPicName = () => {
                const pic = pics.find((p) => p.id === document.id_pic);
                return pic?.name || "-N/A-";
              };

              const getStatusName = () => {
                const status = statuses.find(
                  (s) => s.id === document.id_status
                );
                return status?.name || "-N/A-";
              };

              const getVendorName = () => {
                const vendor = vendors.find((v) => v.id === document.id_vendor);
                return vendor?.name || "-N/A-";
              };

              const getLocationName = () => {
                const location = locations.find(
                  (l) => l.id === document.id_location
                );

                return location?.name || "-N/A-";
              };

              // Menentukan status dokumen berdasarkan exp_date
              const getDocumentStatus = () => {
                if (!document.exp_date) return "Incomplete";

                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const expDate = new Date(document.exp_date);
                expDate.setHours(0, 0, 0, 0);

                return expDate < today ? "Expired" : "Up to Date";
              };

              return (
                <TableRow key={document.id}>
                  {/* 1. Category Name */}
                  <TableCell className="py-3">
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                          {getCategoryName()}
                        </p>
                        <span className="text-gray-500 text-theme-xs dark:text-gray-400">
                          {document.description}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  {/* 2. Institution Name */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {getInstitutionName()}
                  </TableCell>

                  {/* 3. Model Name */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {getModelName()}
                  </TableCell>

                  {/* 4. Series Name */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {getSeriesName()}
                  </TableCell>

                  {/* 5. Capacity */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {document.capacity || "-N/A-"}
                  </TableCell>

                  {/* 6. Area Name */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {getAreaName()}
                  </TableCell>

                  {/* 7. Post Date */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {document.posting_date
                      ? formatDate(document.posting_date)
                      : "-N/A-"}
                  </TableCell>

                  {/* 8. Exp Date */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {document.exp_date
                      ? formatDate(document.exp_date)
                      : "-N/A-"}
                  </TableCell>

                  {/* 9. Document Status (Incomplete/Expired/Up to Date) */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    <Badge
                      color={
                        getDocumentStatus() === "Incomplete"
                          ? "warning"
                          : getDocumentStatus() === "Expired"
                          ? "error"
                          : "success"
                      }
                    >
                      {getDocumentStatus()}
                    </Badge>
                  </TableCell>

                  {/* 10. Description */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {document.description || "-N/A-"}
                  </TableCell>

                  {/* 11. PIC Name */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {getPicName()}
                  </TableCell>

                  {/* 12. Status Name */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {getStatusName()}
                  </TableCell>

                  {/* 13. No PR */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {document.no_pr || "-N/A-"}
                  </TableCell>

                  {/* 14. PR Date */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {document.pr_date ? formatDate(document.pr_date) : "-N/A-"}
                  </TableCell>

                  {/* 15. Vendor Name */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {getVendorName()}
                  </TableCell>

                  {/* 16. Cost */}
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {document.cost
                      ? `Rp${document.cost.toLocaleString()}`
                      : "-N/A-"}
                  </TableCell>
                  <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {getLocationName()}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
