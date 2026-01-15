import axiosInstance from '../axios';
import { Product, CreateProductRequest } from '../../types';

export const productAPI = {
  getAll: async (): Promise<Product[]> => {
    const response = await axiosInstance.get('/products');
    return response;
  },

  getById: async (id: string): Promise<Product> => {
    const response = await axiosInstance.get(`/products/${id}`);
    return response;
  },

  getByCategory: async (categoryId: string): Promise<Product[]> => {
    const response = await axiosInstance.get('/products', {
      params: { categoryId }
    });
    return response;
  },

  getTraderProducts: async (): Promise<Product[]> => {
    const response = await axiosInstance.get('/products/my-products');
    return response;
  },

  create: async (data: CreateProductRequest): Promise<Product> => {
    const response = await axiosInstance.post('/products', data);
    return response;
  },

  update: async (id: string, data: Partial<CreateProductRequest>): Promise<Product> => {
    const response = await axiosInstance.patch(`/products/${id}`, data);
    return response;
  },

  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/products/${id}`);
  },
};
