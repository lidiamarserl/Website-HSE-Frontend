import api from "../axios";

interface User {
    id: number;
    name: string;
    user_name: string;
    id_department: number;
    id_role: number;
}

interface ApiResponse<T> {
    message: string;
    data: T;
}

export const UserService = {
    getAll: async (): Promise<User[]> => {
        try {
            const response = await api.get("/users");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching users:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<User> => {
        try {
            const response = await api.get(`/users/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching user with id ${id}:`, error);
            throw error;
        }
    },

    create: async (user: Omit<User, 'id'>): Promise<User> => {
        try {
            const response = await api.post<ApiResponse<User>>("/users", user);
            return response.data.data;
        } catch (error) {
            console.error("Error creating user:", error);
            throw error;
        }
    },

    createBatch: async (user: Omit<User, 'id'>[]): Promise<User[]> => {
        try {
            const response = await api.post<ApiResponse<User[]>>("/users", user);
            return response.data.data;
        } catch (error) {
            console.error("Error creating users batch:", error);
            throw error;
        }
    },

    update: async (id: number, user: Partial<User>): Promise<User> => {
        try {
            const response = await api.patch<ApiResponse<User>>(`/users/${id}`, user);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating user with id ${id}:`, error);
            throw error;
        }
    },

    updateBatch: async (ids: number[], user: Partial<User>[]): Promise<User[]> => {
        try {
            const response = await api.patch<ApiResponse<User[]>>("/users", { ids, user });
            return response.data.data;
        } catch (error) {
            console.error("Error updating users batch:", error);
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/users/${id}`);
        } catch (error) {
            console.error(`Error deleting user with id ${id}:`, error);
            throw error;
        }
    },

    

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete("/users", { data: { ids } });
        } catch (error) {
            console.error("Error deleting users batch:", error);
            throw error;
        }
    }
};