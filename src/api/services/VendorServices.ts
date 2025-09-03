import api from "../axios";

interface Vendor {
    id: number;
    name: string;
}



interface ApiResponse<T> {
    message: string;
    data: T;
}

export const VendorService = {
    getAll: async (): Promise<Vendor[]> => {
        try {
            const response = await api.get("/vendors");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching vendors:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<Vendor> => {
        try {
            const response = await api.get(`/vendors/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching vendor with id ${id}:`, error);
            throw error;
        }
    },

    create: async (vendor: Omit<Vendor, 'id'>): Promise<Vendor> => {
        try {
            const response = await api.post<ApiResponse<Vendor>>("/vendors", vendor);
            return response.data.data;
        } catch (error) {
            console.error("Error creating vendor:", error);
            throw error;
        }
    },

    createBatch: async (vendor: Omit<Vendor, 'id'>[]): Promise<Vendor[]> => {
        try {
            const response = await api.post<ApiResponse<Vendor[]>>("/vendors", vendor);
            return response.data.data;
        } catch (error) {
            console.error("Error creating vendors batch:", error);
            throw error;
        }
    },

    update: async (id: number, vendor: Partial<Vendor>): Promise<Vendor> => {
        try {
            const response = await api.patch<ApiResponse<Vendor>>(`/vendors/${id}`, vendor);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating vendor with id ${id}:`, error);
            throw error;
        }
    },

    updateBatch: async (ids: number[], vendor: Partial<Vendor>[]): Promise<Vendor[]> => {
        try {
            const response = await api.patch<ApiResponse<Vendor[]>>("/vendors", { ids, vendor });
            return response.data.data;
        } catch (error) {
            console.error("Error updating vendors batch:", error);
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/vendors/${id}`);
        } catch (error) {
            console.error(`Error deleting vendor with id ${id}:`, error);
            throw error;
        }
    },

    

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete("/vendors", { data: { ids } });
        } catch (error) {
            console.error("Error deleting vendors batch:", error);
            throw error;
        }
    }   
};