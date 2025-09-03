import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../ui/table";
// import Badge from "../../ui/badge/Badge";
import { useState, useEffect } from "react";
import { UserService, DepartmentService, RoleService } from "../../../api";
// import { TableFooter } from "@mui/material";
import TablePagination from "@mui/material/TablePagination";
import { useWindowSize } from "react-use";

export default function UserData() {
  const [users, setUsers] = useState<User[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const { width } = useWindowSize();
  const [rowsPerPage, setRowsPerPage] = useState(width < 640 ? 5 : 20);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [userData, departmentData, roleData] = await Promise.all([
          // DocumentService.getAll(),
          UserService.getAll(),
          DepartmentService.getAll(),
          RoleService.getAll(),
        ]);

        setUsers(userData);
        setDepartments(departmentData);
        setRoles(roleData);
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

  const getRoleName = (id: number) =>
    roles.find((r) => r.id === id)?.name || "-N/A-";
  const getDepartmentName = (id: number) =>
    departments.find((d) => d.id === id)?.name || "-N/A-";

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
            fontWeight: "bold",
            fontSize: "0.75rem",
            color: "#6b7280",
            "& .MuiTablePagination-selectLabel": {
              fontFamily: '"Outfit", sans-serif',
            },
            "& .MuiTablePagination-displayedRows": {
              fontFamily: '"Outfit", sans-serif',
            },
            "& .MuiTablePagination-actions": {
              fontFamily: '"Outfit", sans-serif',
            },
          }}
          // count={DocumentService.length}
          count={users.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </div>
      <div className="max-w-full overflow-x-auto">
        <Table className="table-auto">
          <TableHeader className="border-gray-100 dark:border-gray-800 border-y ">
            <TableRow>
              <TableCell
                isHeader
                className=" py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[170px] max-w-[400px]"
              >
                Name
              </TableCell>
              <TableCell
                isHeader
                className=" py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[170px] max-w-[400px]"
              >
                User Name
              </TableCell>
              <TableCell
                isHeader
                className=" py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[170px] max-w-[400px]"
              >
                Depatment
              </TableCell>
              <TableCell
                isHeader
                className=" py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[170px] max-w-[400px]"
              >
                Role
              </TableCell>
              <TableCell
                isHeader
                className=" py-3 font-bold text-gray-500 justify-center text-theme-xs dark:text-gray-400 border-r border-gray-200 dark:border-gray-700  min-w-[170px] max-w-[400px]"
              >
                Action
              </TableCell>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {users
              // .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((user, index) => (
                <TableRow
                  key={user.id}
                  className={`${
                    index % 2 === 0
                      ? "bg-white dark:bg-gray-900"
                      : "bg-gray-50 dark:bg-gray-800"
                  }`}
                >
                  <TableCell  className="pl-1 py-1 border-r border-gray-200 dark:border-gray-700">
                    <div className="flex item-center gap-3">
                      <div>
                        <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                          {user.name}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell  className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {user.user_name}
                  </TableCell>
                  <TableCell  className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {getRoleName(user.id_role)}
                  </TableCell>
                  <TableCell  className="pl-1 py-1 text-gray-500 text-theme-sm dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                    {getDepartmentName(user.id_department)}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
