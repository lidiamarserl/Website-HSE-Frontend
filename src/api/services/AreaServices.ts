import api from "../axios";

interface Area {
    id: number;
    name: string;
}

interface ApiResponse<T> {
    message: string;
    data: T;
}

export const AreaService = {
    getAll: async (): Promise<Area[]>=> {
        try {
            const response = await api.get("/areas");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching areas:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<Area[]>=> {
        try {
            const response = await api.get(`/areas/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching area with id ${id}:`, error);
            throw error;
        }
    },

    create: async (area: Omit<Area, 'id'>): Promise<Area> => {
        try {
            const response = await api.post<ApiResponse<Area>>("/areas", area);
            return response.data.data;
        } catch (error) {
            console.error("Error creating area:", error);
            throw error;
        }
    },

    createBatch: async (area: Omit<Area, 'id'>[]): Promise<Area[]> => {
        try {
            const response = await api.post<ApiResponse<Area[]>>("/areas", area);
            return response.data.data;
        }
        catch (error) {
            console.error("Error creating areas batch:", error);
            throw error;
        }
    },

    update: async (id: number, area: Partial<Area>): Promise<Area> => {
        try {
            const response = await api.patch<ApiResponse<Area>>(`/areas/${id}`, area);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating area with id ${id}:`, error);
            throw error;
        }
    },

    updateBatch: async (area: Partial<Area>[]): Promise<Area[]> => {
        try { 
            const response = await api.patch<ApiResponse<Area[]>>("/areas", area);
            return response.data.data;
        }
        catch (error) {
            console.error("Error updating areas batch:", error);
            throw error;
        }
    },


    delete: async (id: number): Promise<void> => {
        try {
            const response = await api.delete(`/areas/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error deleting area with id ${id}:`, error);
            throw error;
        }
    },


    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            const response = await api.delete("/areas", { data: { ids } });
            return response.data.data;
        } catch (error) {
            console.error("Error deleting areas batch:", error);
            throw error;
        }
    },

}