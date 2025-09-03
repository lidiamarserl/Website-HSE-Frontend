import api from "../axios";

interface DocumentFile {
    id: number;
    id_document: number;
    file_data: string;
    url: string;
}   

interface ApiResponse<T> {
    message: string;
    data: T;
}

export const DocumentFileService = {
    getAll: async (): Promise<DocumentFile[]> => {
        try {
            const response = await api.get("/document-files");
            return response.data.data;
        } catch (error) {
            console.error("Error fetching document files:", error);
            throw error;
        }
    },

    getById: async (id: number): Promise<DocumentFile> => {
        try {
            const response = await api.get(`/document-files/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Error fetching document file with id ${id}:`, error);
            throw error;
        }
    },

    create: async (documentFile: Omit<DocumentFile, 'id'>): Promise<DocumentFile> => {
        try {
            const response = await api.post<ApiResponse<DocumentFile>>("/document-files", documentFile);
            return response.data.data;
        } catch (error) {
            console.error("Error creating document file:", error);
            throw error;
        }
    },

    createBatch: async (documentFiles: Omit<DocumentFile, 'id'>[]): Promise<DocumentFile[]> => {
        try {
            const response = await api.post<ApiResponse<DocumentFile[]>>("/document-files", documentFiles);
            return response.data.data;
        } catch (error) {
            console.error("Error creating document files batch:", error);
            throw error;
        }
    },

    update: async (id: number, documentFile: Partial<DocumentFile>): Promise<DocumentFile> => {
        try {
            const response = await api.patch<ApiResponse<DocumentFile>>(`/document-files/${id}`, documentFile);
            return response.data.data;
        } catch (error) {
            console.error(`Error updating document file with id ${id}:`, error);
            throw error;
        }
    },

    updateBatch: async (documentFiles: Partial<DocumentFile[]>): Promise<DocumentFile[]> => {
        try {
            const response = await api.patch<ApiResponse<DocumentFile[]>>("/document-files", documentFiles);
            return response.data.data;
        } catch (error) {
            console.error("Error updating document files batch:", error);
            throw error;
        }
    },


    delete: async (id: number): Promise<void> => {
        try {
            await api.delete(`/document-files/${id}`);
        } catch (error) {
            console.error(`Error deleting document file with id ${id}:`, error);
            throw error;
        }
    },

    deleteBatch: async (ids: number[]): Promise<void> => {
        try {
            await api.delete("/document-files", { data: { ids } });
        } catch (error) {
            console.error("Error deleting document files batch:", error);
            throw error;
        }
    }

};