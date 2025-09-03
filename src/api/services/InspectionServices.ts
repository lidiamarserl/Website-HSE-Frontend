import api from "../axios";

interface Inspection {
    id: number;
    name: string;
    date: string;
    cost: string | null;
    id_vendor: number | null;
    id_vendor2:number | null;
}

interface ApiResponse<T> {
    message: string;
    data: T;
}  


export const InspectionService = {
    getAll: async (): Promise<Inspection[]> => {
        try {
            const response = await api.get("/inspections");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching inspections:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<Inspection> => {
        try {
            const response = await api.get(`/inspections/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching inspection with id ${id}:`, error);
            throw error;
        }
    }, 

    create: async (inspection: Omit<Inspection, 'id'>): Promise<Inspection> => {
        try {
            const response = await api.post<ApiResponse<Inspection>>("/inspections", inspection);
            return response.data.data;
        }
        catch (error) { 
            console.error("Error creating inspection:", error);
            throw error;
        }
    },

    createBatch: async (inspections: Omit<Inspection, 'id'>[]): Promise<Inspection[]> => {
        try {
            const response = await api.post<ApiResponse<Inspection[]>>("/inspections", inspections);
            return response.data.data;
        }
        catch (error) {
            console.error("Error creating inspections batch:", error);
            throw error;
        }
    },

    update: async (id: number, inspection: Partial<Inspection>): Promise<Inspection> => {
        try {
            const response = await api.patch<ApiResponse<Inspection>>(`/inspections/${id}`, inspection);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating inspection with id ${id}:`, error);
            throw error;
        }
    },

    updateBatch: async (inspections: { id: number; data: Partial<Inspection> }[]): Promise<Inspection[]> => {
        try {
            const response = await api.patch<ApiResponse<Inspection[]>>('/inspections', inspections);
            return response.data.data;
        }
        catch (error) {
            console.error("Error updating inspections batch:", error);
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/inspections/${id}`);
        } catch (error) {
            console.error(`Error deleting inspection with id ${id}:`, error);
            throw error;
        }
    },

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete('/inspections', { data: { ids } });
        } catch (error) {
            console.error(`Error deleting inspections with ids ${ids}:`, error);
            throw error;
        }
    }
    
}



