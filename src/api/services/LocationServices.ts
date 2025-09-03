import api  from "../axios";

interface Location {
    id: number;
    name: string;
}

interface ApiResponse<T> {
    message: string;
    data: T;
}

export const LocationService = {
    getAll: async (): Promise<Location[]> => {
        try {
            const response = await api.get("/locations");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching locations:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<Location> => {
        try {
            const response = await api.get(`/locations/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching location with id ${id}:`, error);
            throw error;
        }
    },

    create: async (location: Omit<Location, 'id'>): Promise<Location> => {
        try {
            const response = await api.post<ApiResponse<Location>>("/locations", location);
            return response.data.data;
        } catch (error) {
            console.error("Error creating location:", error);
            throw error;
        }
    },

    createBatch: async (locations: Omit<Location, 'id'>[]): Promise<Location[]> => {
        try {
            const response = await api.post<ApiResponse<Location[]>>("/locations", locations);
            return response.data.data;
        } catch (error) {
            console.error("Error creating locations batch:", error);
            throw error;
        }
    },


    update: async (id: number, location: Partial<Location>): Promise<Location> => {
        try {
            const response = await api.patch<ApiResponse<Location>>(`/locations/${id}`, location);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating location with id ${id}:`, error);
            throw error;
        }
    },

    updateBatch: async (locations: Partial<Location>[]): Promise<Location[]> => {
        try {
            const response = await api.patch<ApiResponse<Location[]>>("/locations", locations);
            return response.data.data;
        }
        catch (error) {
            console.error("Error updating locations batch:", error);
            throw error;
        }
    },


    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/locations/${id}`);
        } catch (error) {
            console.error(`Error deleting location with id ${id}:`, error);
            throw error;
        }
    },

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete("/locations", { data: { ids } });
        } catch (error) {
            console.error("Error deleting locations batch:", error);
            throw error;
        }
    },
};





