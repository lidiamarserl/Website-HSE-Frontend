import api from "../axios";

interface Document {
    id: number;
    no_document: string;
    capacity: string | null;
    description: string | null;
    posting_date: string | null;
    exp_date: string | null;
    no_pr: string | null;
    id_category: number | null;
    id_institution: number | null;
    id_model: number | null;
    id_series: number | null;
    id_area: number | null;
    id_vendor: number | null;
    id_pic: number | null;
    id_location: number | null;
    cost: string | null;
    id_status: number;
}

interface ApiResponse<T> {
    // status: string;
    message: string;
    data: T;
}

export const DocumentService = {
    getAll: async (): Promise<Document[]> => {
        try {
            // const response = await api.get<ApiResponse<Document[]>>('/documents');
            const response = await api.get('/documents');
            return response.data.data;
        } catch (error) {
            console.error("Error fetching documents:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<Document> => {
        try {
            const response = await api.get(`/documents/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching document with id ${id}:`, error);
            throw error;
        }
    }, 

    create: async (document: Omit<Document, 'id'>): Promise<Document> => {
        try {
            const response = await api.post<ApiResponse<Document>>("/documents", document);
            return response.data.data;
        }
        catch (error) { 
            console.error("Error creating document:", error);
            throw error;
        }
    },


    createBatch: async (documents: Omit<Document, 'id'>[]): Promise<Document[]> => {
        try {
            const response = await api.post<ApiResponse<Document[]>>("/documents", documents);
            return response.data.data;
        }
        catch (error) {
            console.error("Error creating documents batch:", error);
            throw error;
        }
    },

    update: async (id: number, document: Partial<Document>): Promise<Document> => {
        try {
            const response = await api.patch<ApiResponse<Document>>(`/documents/${id}`, document);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating document with id ${id}:`, error);
            throw error;
        }
    },

    updateBatch: async (documents: { id: number; data: Partial<Document> }[]): Promise<Document[]> => {
        try {
            const response = await api.patch<ApiResponse<Document[]>>('/documents', documents);
            return response.data.data;
        }
        catch (error) {
            console.error("Error updating documents batch:", error);
            throw error;
        }
    },

    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/documents/${id}`);
        } catch (error) {
            console.error(`Error deleting document with id ${id}:`, error);
            throw error;
        }
    },

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete('/documents', { data: { ids } });
        } catch (error) {
            console.error("Error deleting documents batch:", error);
            throw error;
        }
    }
}