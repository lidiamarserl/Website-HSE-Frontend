import api from "../axios";

interface Model {
    id: number;
    name: string;
}

interface ApiResponse<T> {
    message: string;
    data: T;
}


export const ModelService = {
    getAll: async (): Promise<Model[]> => {
        try {
            const response = await api.get("/models");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching models:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<Model> => {
        try {
            const response = await api.get(`/models/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching model with id ${id}:`, error);
            throw error;
        }
    },

    create: async (model: Omit<Model, 'id'>): Promise<Model> => {
        try {
            const response = await api.post<ApiResponse<Model>>("/models", model);
            return response.data.data;
        } catch (error) {
            console.error("Error creating model:", error);
            throw error;
        }
    },

    createBatch: async (models: Omit<Model, 'id'>[]): Promise<Model[]> => {
        try {
            const response = await api.post<ApiResponse<Model[]>>("/models", models);
            return response.data.data;
        } catch (error) {
            console.error("Error creating models batch:", error);
            throw error;
        }
    },

    update: async (id: number, model: Partial<Model>): Promise<Model> => {
        try {
            const response = await api.patch<ApiResponse<Model>>(`/models/${id}`, model);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating model with id ${id}:`, error);
            throw error;
        }
    },

    updateBatch: async (models: { id: number; data: Partial<Model> }[]): Promise<Model[]> => {
        try {
            const response = await api.patch<ApiResponse<Model[]>>('/models', models);
            return response.data.data;
        } catch (error) {
            console.error("Error updating models batch:", error);
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/models/${id}`);
        } catch (error) {
            console.error(`Error deleting model with id ${id}:`, error);
            throw error;
        }
    },

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete('/models', { data: { ids } });
        } catch (error) {
            console.error("Error deleting models batch:", error);
            throw error;
        }
    }


    
};