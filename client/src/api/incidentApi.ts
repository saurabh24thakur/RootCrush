import { api } from '@/lib/axios';

export interface IncidentCreatePayload {
  title?: string;
  errorText?: string;
  errorType: string;
  file?: File;
}

export interface IncidentSummary {
  _id: string;
  title: string;
  status: string;
  createdAt: string;
  errorType: string;
  metadata?: {
    autoDetected?: boolean;
    service?: string;
    environment?: string;
  };
}

export interface IncidentStats {
  byStatus: { draft: number; analyzing: number; analyzed: number; resolved: number };
  byErrorType: { log: number; stack_trace: number; alert: number; metrics: number; other: number };
  recentCount: number;
  totalCount: number;
}

export interface Incident {
  _id: string;
  title: string;
  errorText: string;
  errorType: string;
  status: string;
  filePath?: string;
  metadata: {
    service?: string;
    environment?: string;
    autoDetected?: boolean;
    source?: string;
    jiraTicketUrl?: string;
    githubIssueUrl?: string;
  };
  analysis: {
    rootCauses: Array<{
      cause: string;
      confidence: number;
      reasoning: string;
    }>;
    suggestedFixes: Array<{
      steps: string[];
      codeSnippet?: string;
      rollbackSteps?: string[];
    }>;
    confidenceScore: number;
    similarIncidentIds: string[];
    analyzedAt: string;
    category: string;
    severity: string;
    serviceLayer: string;
    userImpact: string;
    estimatedFixTime: string;
    autoHealScript?: string;
    preventionTips: string[];
    monitoringSuggestions: string[];
  };
  resolvedFix?: {
    steps: string[];
    codeSnippet?: string;
  };
  resolvedAt?: string;
  resolvedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export const createIncident = async (payload: IncidentCreatePayload) => {
  const formData = new FormData();
  if (payload.title) formData.append('title', payload.title);
  if (payload.errorText) formData.append('errorText', payload.errorText);
  formData.append('errorType', payload.errorType);
  if (payload.file) formData.append('file', payload.file);

  const response = await api.post('/api/incidents', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const fetchIncidents = async (params?: {
  page?: number;
  limit?: number;
  status?: string;
  errorType?: string;
  search?: string;
}) => {
  const response = await api.get('/api/incidents', { params });
  return response.data;
};

export const fetchIncidentById = async (id: string) => {
  const response = await api.get(`/api/incidents/${id}`);
  return response.data;
};

export const resolveIncident = async (id: string, resolvedFix: { steps: string[]; codeSnippet?: string }) => {
  const response = await api.put(`/api/incidents/${id}/resolve`, { resolvedFix });
  return response.data;
};

export const deleteIncident = async (id: string) => {
  const response = await api.delete(`/api/incidents/${id}`);
  return response.data;
};

export const fetchIncidentStats = async () => {
  const response = await api.get('/api/incidents/stats');
  return response.data;
};
