import axiosInstance from '../axios';
import { LoginRequest, RegisterRequest, AuthResponse, User } from '../../types';

export const authAPI = {
  login: async (credentials: LoginRequest): Promise<{ user: User; token: string }> => {
    const response: AuthResponse = await axiosInstance.post('/auth/login', credentials);
    return {
      user: response.user,
      token: response.access_token,
    };
  },

  register: async (userData: RegisterRequest): Promise<{ user: User; token: string }> => {
    const response: AuthResponse = await axiosInstance.post('/auth/register', userData);
    return {
      user: response.user,
      token: response.access_token,
    };
  },

  getCurrentUser: async (): Promise<{ user: User }> => {
    // Note: Backend may not have /auth/me endpoint
    // This will need to be added to backend or use JWT decode
    const response = await axiosInstance.get('/auth/me');
    return response;
  },

  logout: async (): Promise<void> => {
    // Backend doesn't have logout endpoint - just clear local token
    return Promise.resolve();
  },
};
