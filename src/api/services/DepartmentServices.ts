import api from "../axios";

interface Department {
    id: number; 
    name: string;
}

interface ApiResponse<T> {
    message: string;
    data: T;
}

export const DepartmentService = {
    getAll: async (): Promise<Department[]> => {
        try {
            const response = await api.get("/departments");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching departments:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<Department> => {
        try {
            const response = await api.get(`/departments/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching department with id ${id}:`, error);
            throw error;
        }
    }, 

    create: async (department: Omit<Department, 'id'>): Promise<Department> => {
        try {
            const response = await api.post<ApiResponse<Department>>("/departments", department);
            return response.data.data;
        }
        catch (error) { 
            console.error("Error creating department:", error);
            throw error;
        }
    },

    createBatch: async (departments: Omit<Department, 'id'>[]): Promise<Department[]> => {
        try {
            const response = await api.post<ApiResponse<Department[]>>("/departments", departments);
            return response.data.data;
        }
        catch (error) {
            console.error("Error creating departments batch:", error);
            throw error;
        }
    },

    update: async (id: number, department: Partial<Department>): Promise<Department> => {
        try {
            const response = await api.patch<ApiResponse<Department>>(`/departments/${id}`, department);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating department with id ${id}:`, error);
            throw error;
        }
    },
}



