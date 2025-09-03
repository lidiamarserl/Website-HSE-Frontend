import api from "../axios";

interface PIC {
    id: number;
    name: string;
}

interface ApiResponse<T> {
    message: string;
    data: T;
}

export const PICService = {
    getAll: async (): Promise<PIC[]> => {
        try {
            const response = await api.get("/pics");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching PICs:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<PIC> => {
        try {
            const response = await api.get(`/pics/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching PIC with id ${id}:`, error);
            throw error;
        }
    },

    create: async (pic: Omit<PIC, 'id'>): Promise<PIC> => {
        try {
            const response = await api.post<ApiResponse<PIC>>("/pics", pic);
            return response.data.data;
        } catch (error) {
            console.error("Error creating PIC:", error);
            throw error;
        }
    },

    createBatch: async (pics: Omit<PIC, 'id'>[]): Promise<PIC[]> => {
        try {
            const response = await api.post<ApiResponse<PIC[]>>("/pics", pics);
            return response.data.data;
        } catch (error) {
            console.error("Error creating PICs batch:", error);
            throw error;
        }
    },

    update: async (id: number, pic: Partial<PIC>): Promise<PIC> => {
        try {
            const response = await api.patch<ApiResponse<PIC>>(`/pics/${id}`, pic);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating PIC with id ${id}:`, error);
            throw error;
        }
    },

    updateBatch: async (pics: Partial<PIC>[]): Promise<PIC[]> => {
        try {
            const response = await api.patch<ApiResponse<PIC[]>>("/pics", pics);
            return response.data.data;
        } catch (error) {
            console.error("Error updating PICs batch:", error);
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/pics/${id}`);
        } catch (error) {
            console.error(`Error deleting PIC with id ${id}:`, error);
            throw error;
        }
    },

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete("/pics", { data: { ids } });
        } catch (error) {
            console.error("Error deleting PICs batch:", error);
            throw error;
        }
    },
};