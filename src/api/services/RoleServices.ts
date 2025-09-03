import api from "../axios";

interface Role {
    id: number;
    name: string;
}

interface ApiResponse<T> {
    message: string;
    data: T;
}

export const RoleService = {
    getAll: async (): Promise<Role[]> => {
        try {
            const response = await api.get("/roles");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching roles:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<Role> => {
        try {
            const response = await api.get(`/roles/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching role with id ${id}:`, error);
            throw error;
        }
    },

    create: async (role: Omit<Role, 'id'>): Promise<Role> => {
        try {
            const response = await api.post<ApiResponse<Role>>("/roles", role);
            return response.data.data;
        } catch (error) {
            console.error("Error creating role:", error);
            throw error;
        }
    },

    createBatch: async (role: Omit<Role, 'id'>[]): Promise<Role[]> => {
        try {
            const response = await api.post<ApiResponse<Role[]>>("/roles", role);
            return response.data.data;
        } catch (error) {
            console.error("Error creating roles batch:", error);
            throw error;
        }
    },

    update: async (id: number, role: Partial<Role>): Promise<Role> => {
        try {
            const response = await api.patch<ApiResponse<Role>>(`/roles/${id}`, role);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating role with id ${id}:`, error);
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/roles/${id}`);
        } catch (error) {
            console.error(`Error deleting role with id ${id}:`, error);
            throw error;
        }
    },

    updateBatch: async (ids: number[], role: Partial<Role>[]): Promise<Role[]> => {
        try {
            const response = await api.patch<ApiResponse<Role[]>>("/roles", { ids, role });
            return response.data.data;
        } catch (error) {
            console.error("Error updating roles batch:", error);
            throw error;
        }
    },

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete("/roles", { data: { ids } });
        } catch (error) {
            console.error("Error deleting roles batch:", error);
            throw error;
        }
    }   
};