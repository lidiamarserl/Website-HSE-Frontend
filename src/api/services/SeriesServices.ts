import api from "../axios";

interface Series {
    id: number;
    name: string;
}

interface ApiResponse<T> {
    message: string;
    data: T;
}

export const SeriesService = {
    getAll: async (): Promise<Series[]> => {
        try {
            const response = await api.get("/series");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching series:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<Series> => {
        try {
            const response = await api.get(`/series/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching series with id ${id}:`, error);
            throw error;
        }
    },

    create: async (series: Omit<Series, 'id'>): Promise<Series> => {
        try {
            const response = await api.post<ApiResponse<Series>>("/series", series);
            return response.data.data;
        } catch (error) {
            console.error("Error creating series:", error);
            throw error;
        }
    },

    createBatch: async (series: Omit<Series, 'id'>[]): Promise<Series[]> => {
        try {
            const response = await api.post<ApiResponse<Series[]>>("/series", series);
            return response.data.data;
        } catch (error) {
            console.error("Error creating series batch:", error);
            throw error;
        }
    },

    update: async (id: number, series: Partial<Series>): Promise<Series> => {
        try {
            const response = await api.patch<ApiResponse<Series>>(`/series/${id}`, series);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating series with id ${id}:`, error);
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/series/${id}`);
        } catch (error) {
            console.error(`Error deleting series with id ${id}:`, error);
            throw error;
        }
    },

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete("/series", { data: { ids } });
        } catch (error) {
            console.error("Error deleting series batch:", error);
            throw error;
        }
    },

    updateBatch: async (ids: number[], series: Partial<Series>[]): Promise<Series[]> => {
        try {
            const response = await api.patch<ApiResponse<Series[]>>("/series", { ids, series });
            return response.data.data;
        } catch (error) {
            console.error("Error updating series batch:", error);
            throw error;
        }
    },
};