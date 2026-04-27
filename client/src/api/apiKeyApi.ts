import { api } from '@/lib/axios';

export interface ApiKey {
  _id: string;
  name: string;
  isActive: boolean;
  lastUsedAt?: string;
  totalRequests: number;
  createdAt: string;
}

export interface CreateApiKeyResponse {
  success: boolean;
  data: {
    id: string;
    key: string;
    name: string;
    createdAt: string;
  };
  message: string;
}

export const createApiKey = async (name: string) => {
  const response = await api.post('/api/keys', { name });
  return response.data;
};

export const fetchApiKeys = async () => {
  const response = await api.get('/api/keys');
  return response.data;
};

export const deleteApiKey = async (id: string) => {
  const response = await api.delete(`/api/keys/${id}`);
  return response.data;
};