import api from "../axios";

interface Institution {
    id: number; 
    name: string;
}

interface ApiResponse<T> {
    message: string;    
    data: T;
}

export const InstitutionService = {
    getAll: async (): Promise<Institution[]> => {
        try {
            const response = await api.get("/institutions");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching institutions:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<Institution> => {
        try {
            const response = await api.get(`/institutions/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching institution with id ${id}:`, error);
            throw error;
        }
    },


    create: async (institution: Omit<Institution, 'id'>): Promise<Institution> => {
        try {
            const response = await api.post<ApiResponse<Institution>>("/institutions", institution);
            return response.data.data;
        } catch (error) {
            console.error("Error creating institution:", error);
            throw error;
        }
    },

    createBatch: async (institutions: Omit<Institution, 'id'>[]): Promise<Institution[]> => {
        try {
            const response = await api.post<ApiResponse<Institution[]>>("/institutions", institutions);
            return response.data.data;
        } catch (error) {
            console.error("Error creating institutions batch:", error);
            throw error;
        }
    },

    update: async (id: number, institution: Partial<Institution>): Promise<Institution> => {
        try {
            const response = await api.patch<ApiResponse<Institution>>(`/institutions/${id}`, institution);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating institution with id ${id}:`, error);
            throw error;
        }
    },

    updateBatch: async (institutions: Partial<Institution[]>): Promise<Institution[]> => {
        try {
            const response = await api.patch<ApiResponse<Institution[]>>("/institutions", institutions);
            return response.data.data;
        } catch (error) {
            console.error("Error updating institutions batch:", error);
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/institutions/${id}`);
        } catch (error) {
            console.error(`Error deleting institution with id ${id}:`, error);
            throw error;
        }
    },

    

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete("/institutions", { data: { ids } });
        } catch (error) {
            console.error("Error deleting institutions batch:", error);
            throw error;
        }
    }
};