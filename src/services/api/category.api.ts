import axiosInstance from '../axios';
import { Category } from '../../types';

export const categoryAPI = {
  getAll: async (): Promise<Category[]> => {
    const response = await axiosInstance.get('/categories');
    return response;
  },

  getById: async (id: string): Promise<Category> => {
    const response = await axiosInstance.get(`/categories/${id}`);
    return response;
  },

  create: async (data: { name: string; description?: string; imageUrl?: string }): Promise<Category> => {
    const response = await axiosInstance.post('/categories', data);
    return response;
  },

  update: async (id: string, data: Partial<Category>): Promise<Category> => {
    const response = await axiosInstance.patch(`/categories/${id}`, data);
    return response;
  },

  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/categories/${id}`);
  },
};
