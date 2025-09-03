import api from "../axios";

interface Status {
    id: number;
    name: string;
}

interface ApiResponse<T> {
    message: string;
    data: T;
}

export const StatusService = {
    getAll: async (): Promise<Status[]> => {
        try {
            const response = await api.get("/status");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching status:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<Status> => {
        try {
            const response = await api.get(`/status/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching status with id ${id}:`, error);
            throw error;
        }
    },

    create: async (status: Omit<Status, 'id'>): Promise<Status> => {
        try {
            const response = await api.post<ApiResponse<Status>>("/status", status);
            return response.data.data;
        } catch (error) {
            console.error("Error creating status:", error);
            throw error;
        }
    },

    createBatch: async (status: Omit<Status, 'id'>[]): Promise<Status[]> => {
        try {
            const response = await api.post<ApiResponse<Status[]>>("/status", status);
            return response.data.data;
        } catch (error) {
            console.error("Error creating status batch:", error);
            throw error;
        }
    },

    update: async (id: number, status: Partial<Status>): Promise<Status> => {
        try {
            const response = await api.patch<ApiResponse<Status>>(`/status/${id}`, status);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating status with id ${id}:`, error);
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/status/${id}`);
        } catch (error) {
            console.error(`Error deleting status with id ${id}:`, error);
            throw error;
        }
    },

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete("/status", { data: { ids } });
        } catch (error) {
            console.error("Error deleting status batch:", error);
            throw error;
        }
    },

    updateBatch: async (ids: number[], status: Partial<Status>[]): Promise<Status[]> => {
        try {
            const response = await api.patch<ApiResponse<Status[]>>("/status", { ids, status });
            return response.data.data;
        } catch (error) {
            console.error("Error updating status batch:", error);
            throw error;
        }
    },
};