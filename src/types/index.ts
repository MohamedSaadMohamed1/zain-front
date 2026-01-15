// User Roles
export enum UserRole {
  USER = 'user',
  TRADER = 'trader',
  ADMIN = 'admin',
}

// Auth Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  address?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  phone: string;
}

export interface AuthResponse {
  user: User;
  access_token: string;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryState {
  categories: Category[];
  isLoading: boolean;
  error: string | null;
}

// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  categoryId: string;
  category?: Category;
  traderId: string;
  trader?: {
    id: string;
    name: string;
  };
  imageUrl?: string;
  images?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductState {
  products: Product[];
  currentProduct: Product | null;
  isLoading: boolean;
  error: string | null;
}

export interface CreateProductRequest {
  name: string;
  description: string;
  price: number;
  stock: number;
  categoryId: string;
  imageUrl?: string;
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {
  id: string;
}

// Cart Types
export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  total: number;
}

// Order Types
export enum OrderStatus {
  PENDING = 'pending',
  PREPARING = 'preparing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}

export interface OrderItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  user?: User;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  shippingAddress: string;
  phone: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
  isLoading: boolean;
  error: string | null;
}

export interface CreateOrderRequest {
  shippingAddress: string;
  contactPhone: string;
  notes?: string;
}

export interface UpdateOrderStatusRequest {
  orderId: string;
  status: OrderStatus;
}

// Trader Types
export interface Trader extends User {
  role: UserRole.TRADER;
  isActive: boolean;
}

export interface TraderState {
  traders: Trader[];
  isLoading: boolean;
  error: string | null;
}

export interface CreateTraderRequest {
  email: string;
  password: string;
  name: string;
  phone: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Navigation Types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type UserStackParamList = {
  UserHome: undefined;
  ProductDetails: { productId: string };
  Cart: undefined;
  CreateOrder: undefined;
  MyOrders: undefined;
  OrderTracking: { orderId: string };
};

export type TraderStackParamList = {
  TraderHome: undefined;
  MyProducts: undefined;
  AddProduct: undefined;
  EditProduct: { productId: string };
  TraderOrders: undefined;
};

export type AdminStackParamList = {
  Dashboard: undefined;
  ManageTraders: undefined;
  CreateTrader: undefined;
  ManageCategories: undefined;
  AllOrders: undefined;
};
