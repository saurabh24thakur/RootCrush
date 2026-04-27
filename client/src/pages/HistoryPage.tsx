import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { fetchIncidents } from '@/api/incidentApi';
import { motion } from 'framer-motion';

const HistoryPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['incidents'],
    queryFn: fetchIncidents,
    staleTime: 1000 * 60,
  });

  const incidents = data?.data?.incidents ?? [];

  return (
    <div className="space-y-8">
      <div className="glass-card rounded-[32px] border border-white/10 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.22)]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">Analysis History</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">All your incidents</h1>
          </div>
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-300">
            {isLoading ? 'Loading history…' : `${incidents.length} incidents`}
          </div>
        </div>
      </div>

      <div className="glass-card rounded-[32px] border border-white/10 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.22)]">
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3 text-left text-sm text-zinc-300">
            <thead>
              <tr>
                <th className="pb-3 text-zinc-500">Title</th>
                <th className="pb-3 text-zinc-500">Type</th>
                <th className="pb-3 text-zinc-500">Status</th>
                <th className="pb-3 text-zinc-500">Date</th>
                <th className="pb-3 text-zinc-500">Action</th>
              </tr>
            </thead>
            <tbody>
              {incidents.length ? (
                incidents.map((incident: any) => (
                  <motion.tr
                    key={incident.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-[26px] border border-white/10 bg-[#0f0f0f]"
                  >
                    <td className="px-4 py-4 font-semibold text-white">{incident.title}</td>
                    <td className="px-4 py-4">{incident.errorType || 'log'}</td>
                    <td className="px-4 py-4 text-[#22c55e]">{incident.status}</td>
                    <td className="px-4 py-4 text-zinc-500">{new Date(incident.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-4">
                      <Link
                        to={`/analysis/${incident.id}`}
                        className="rounded-full bg-[#22c55e]/10 px-4 py-2 text-sm text-[#22c55e] transition hover:bg-[#22c55e]/15"
                      >
                        View
                      </Link>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-sm text-zinc-500">
                    No incidents found yet. Start a new analysis to populate your history.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
