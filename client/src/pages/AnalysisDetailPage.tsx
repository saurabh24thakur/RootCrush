import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchIncidentById, resolveIncident } from '@/api/incidentApi';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const AnalysisDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({
    queryKey: ['incident', id],
    queryFn: () => fetchIncidentById(id || ''),
    enabled: Boolean(id),
  });

  const incident = data?.data;
  const rootCauses = incident?.analysis?.rootCauses || [];
  const suggestedFixes = incident?.analysis?.suggestedFixes || [];
  const similarIncidents = incident?.analysis?.similarIncidentIds || [];
  const resolved = incident?.status === 'resolved';

  return (
    <div className="space-y-8">
      <div className="glass-card rounded-[32px] border border-white/10 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.22)]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">Analysis Detail</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">{data?.data?.title || 'Incident details'}</h1>
          </div>
          <button
            onClick={() => navigate('/history')}
            className="rounded-full bg-white/5 px-5 py-3 text-sm text-zinc-200 transition hover:bg-white/10"
          >
            Back to history
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_0.7fr]">
        <motion.div
          className="glass-card rounded-[32px] border border-white/10 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.22)]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-sm text-zinc-400">Submitted Error</p>
          <pre className="mt-4 max-h-[260px] overflow-auto rounded-[24px] bg-[#0b0b0b] p-5 text-sm leading-7 text-zinc-200">
            {data?.data?.errorText || 'No error text available.'}
          </pre>
          <div className="mt-6 space-y-6">
            <div className="rounded-[28px] bg-[#111111] p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Root causes</p>
              <div className="mt-4 space-y-4">
                {rootCauses.length > 0 ? (
                  rootCauses.map((cause: any, index: number) => (
                    <div key={index} className="rounded-3xl bg-[#0f0f0f] p-4">
                      <p className="font-semibold text-white">{index + 1}. {cause.cause || 'Root cause not available'}</p>
                      {cause.confidence !== undefined && (
                        <p className="mt-2 text-sm text-zinc-400">Confidence: {cause.confidence}%</p>
                      )}
                      {cause.reasoning && (
                        <p className="mt-2 text-sm text-zinc-400">{cause.reasoning}</p>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="rounded-3xl bg-[#0f0f0f] p-4 text-sm text-zinc-400">
                    Analysis is still processing or no root causes were generated yet.
                  </div>
                )}
              </div>
            </div>
            <div className="rounded-[28px] bg-[#111111] p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Suggested fix</p>
              <div className="mt-4 rounded-[24px] bg-[#0b0b0b] p-5 text-sm text-zinc-200">
                {suggestedFixes.length > 0 ? (
                  suggestedFixes.map((fix: any, index: number) => (
                    <div key={index} className="space-y-3">
                      {fix.steps?.length > 0 && (
                        <div>
                          <p className="font-semibold text-white">Fix {index + 1}</p>
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-300">
                            {fix.steps.map((step: string, stepIndex: number) => (
                              <li key={stepIndex}>{step}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {fix.codeSnippet && (
                        <pre className="rounded-2xl bg-[#111111] p-4 text-sm text-zinc-200">
                          {fix.codeSnippet}
                        </pre>
                      )}
                      {fix.rollbackSteps?.length > 0 && (
                        <div>
                          <p className="font-semibold text-white">Rollback</p>
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-300">
                            {fix.rollbackSteps.map((step: string, rollbackIndex: number) => (
                              <li key={rollbackIndex}>{step}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p>No fix suggestions are available yet. Check back once analysis completes.</p>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="glass-card rounded-[32px] border border-white/10 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.22)]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.05 }}
        >
          <div className="flex flex-col gap-4">
            <div className="rounded-[28px] bg-[#0f0f0f] p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Status</p>
              <p className={`mt-3 inline-flex rounded-full px-4 py-2 text-sm ${resolved ? 'bg-[#22c55e]/15 text-[#22c55e]' : 'bg-[#3b82f6]/15 text-[#3b82f6]'}`}>
                {data?.data?.status || 'analyzing'}
              </p>
            </div>
            <div className="rounded-[28px] bg-[#0f0f0f] p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Similar incidents</p>
              <div className="mt-4 space-y-3">
                {similarIncidents.length > 0 ? (
                  similarIncidents.map((incidentId: string) => (
                    <div key={incidentId} className="rounded-3xl bg-[#111111] p-4 text-sm text-zinc-300">
                      Incident {incidentId}
                    </div>
                  ))
                ) : (
                  <div className="rounded-3xl bg-[#111111] p-4 text-sm text-zinc-300">
                    No similar incidents were found for this analysis.
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={() => toast('Resolving is not connected in demo.')}
              className="rounded-full bg-[#22c55e] px-5 py-4 text-sm font-semibold text-black transition hover:bg-[#16a34a]"
            >
              {resolved ? 'Already resolved' : 'Mark as Resolved'}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalysisDetailPage;
