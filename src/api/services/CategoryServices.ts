import api from "../axios";

interface Category {
    id: number;
    name: string;
}

interface ApiResponse<T> {
    message: string;
    data: T;
}

export const CategoryService = {
    getAll: async (): Promise<Category[]> => {
        try {
            const response = await api.get("/categories");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching categories:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<Category> => {
        try {
            const response = await api.get(`/categories/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching category with id ${id}:`, error);
            throw error;
        }
    },

    create: async (category: Omit<Category, 'id'>): Promise<Category> => {
        try {
            const response = await api.post<ApiResponse<Category>>("/categories", category);
            return response.data.data;
        } catch (error) {
            console.error("Error creating category:", error);
            throw error;
        }
    },

    createBatch: async (categories: Omit<Category, 'id'>[]): Promise<Category[]> => {
        try {
            const response = await api.post<ApiResponse<Category[]>>("/categories", categories);
            return response.data.data;
        } catch (error) {
            console.error("Error creating categories batch:", error);
            throw error;
        }
    },

    update: async (id: number, category: Partial<Category>): Promise<Category> => {
        try {
            const response = await api.patch<ApiResponse<Category>>(`/categories/${id}`, category);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating category with id ${id}:`, error);
            throw error;
        }
    },

    updateBatch: async (categories: Partial<Category>[]): Promise<Category[]> => {
        try {
            const response = await api.patch<ApiResponse<Category[]>>("/categories", categories);
            return response.data.data;
        } catch (error) {
            console.error("Error updating categories batch:", error);
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/categories/${id}`);
        } catch (error) {
            console.error(`Error deleting category with id ${id}:`, error);
            throw error;
        }
    },

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete("/categories", { data: { ids } });
        } catch (error) {
            console.error("Error deleting categories batch:", error);
            throw error;
        }
    }

};