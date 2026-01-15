import axiosInstance from '../axios';
import { Trader, CreateTraderRequest } from '../../types';

export const traderAPI = {
  getAll: async (): Promise<Trader[]> => {
    const response = await axiosInstance.get('/users/traders');
    return response;
  },

  create: async (data: CreateTraderRequest): Promise<Trader> => {
    const response = await axiosInstance.post('/users/traders', data);
    return response;
  },

  toggleStatus: async (id: string): Promise<Trader> => {
    // Check if user is active first, then call appropriate endpoint
    const user: Trader = await axiosInstance.get(`/users/${id}`);
    const endpoint = user.isActive ? `/users/${id}/deactivate` : `/users/${id}/activate`;
    const response = await axiosInstance.patch(endpoint);
    return response;
  },
};
