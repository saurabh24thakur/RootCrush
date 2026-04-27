import { api } from '@/lib/axios';

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse<T = any> {
  success: boolean;
  status?: string;
  token?: string;
  message?: string;
  data?: T;
}

const normalizeResponse = <T>(response: any): AuthResponse<T> => ({
  success: response?.status === 'success',
  status: response?.status,
  token: response?.token,
  message: response?.message,
  data: response?.data,
});

export const registerUser = async (payload: RegisterPayload) => {
  const response = await api.post('/api/auth/register', payload);
  return normalizeResponse(response.data);
};

export const loginUser = async (payload: LoginPayload) => {
  const response = await api.post('/api/auth/login', payload);
  return normalizeResponse(response.data);
};

export const fetchCurrentUser = async () => {
  const response = await api.get('/api/auth/me');
  return normalizeResponse(response.data);
};
