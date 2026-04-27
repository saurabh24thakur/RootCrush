import { api } from '@/lib/axios';

export interface MTTRData {
  averageMTTR: number;
  fastestResolution: number;
  slowestResolution: number;
  totalResolved: number;
  mttrByErrorType: Record<string, number>;
  mttrBySeverity: Record<string, number>;
  mttrTrend: Array<{ date: string; avgMTTR: number }>;
  improvement: number;
  unit: string;
}

export const fetchMTTR = async (days: number = 30) => {
  const response = await api.get('/api/mttr', { params: { days } });
  return response.data;
};