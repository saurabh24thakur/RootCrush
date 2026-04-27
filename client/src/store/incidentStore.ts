import { create } from 'zustand';

interface IncidentSummary {
  id: string;
  title: string;
  status: string;
  createdAt: string;
}

interface Incident {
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

interface IncidentState {
  incidents: IncidentSummary[];
  currentIncident: Incident | null;
  isAnalyzing: boolean;
  pollingInterval: NodeJS.Timeout | null;
  setIncidents: (incidents: IncidentSummary[]) => void;
  setCurrentIncident: (incident: Incident | null) => void;
  setAnalyzing: (isAnalyzing: boolean) => void;
  startPolling: (incidentId: string, callback: (incident: Incident) => void) => void;
  stopPolling: () => void;
}

export const useIncidentStore = create<IncidentState>((set, get) => ({
  incidents: [],
  currentIncident: null,
  isAnalyzing: false,
  pollingInterval: null,
  setIncidents: (incidents) => set({ incidents }),
  setCurrentIncident: (incident) => set({ currentIncident: incident }),
  setAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
  startPolling: (incidentId, callback) => {
    const poll = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/incidents/${incidentId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('rootcrush_token')}`,
          },
        });
        const data = await response.json();
        if (data.success) {
          const incident = data.data;
          callback(incident);
          if (incident.status === 'analyzed' || incident.status === 'resolved') {
            get().stopPolling();
          }
        }
      } catch (error) {
        console.error('Polling error:', error);
      }
    };

    // Poll immediately, then every 3 seconds
    poll();
    const interval = setInterval(poll, 3000);

    // Stop after 5 minutes (100 attempts)
    setTimeout(() => {
      get().stopPolling();
    }, 300000);

    set({ pollingInterval: interval });
  },
  stopPolling: () => {
    const { pollingInterval } = get();
    if (pollingInterval) {
      clearInterval(pollingInterval);
      set({ pollingInterval: null });
    }
  },
}));
