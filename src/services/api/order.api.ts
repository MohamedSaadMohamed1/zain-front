import axiosInstance from '../axios';
import { Order, CreateOrderRequest, OrderStatus } from '../../types';

export const orderAPI = {
  getUserOrders: async (): Promise<Order[]> => {
    const response = await axiosInstance.get('/orders/my-orders');
    return response;
  },

  getTraderOrders: async (): Promise<Order[]> => {
    const response = await axiosInstance.get('/orders/trader-orders');
    return response;
  },

  getAllOrders: async (): Promise<Order[]> => {
    const response = await axiosInstance.get('/orders');
    return response;
  },

  getById: async (id: string): Promise<Order> => {
    const response = await axiosInstance.get(`/orders/${id}`);
    return response;
  },

  create: async (data: CreateOrderRequest): Promise<Order> => {
    const response = await axiosInstance.post('/orders', data);
    return response;
  },

  updateStatus: async (orderId: string, status: OrderStatus): Promise<Order> => {
    const response = await axiosInstance.patch(`/orders/${orderId}/status`, { status });
    return response;
  },
};
