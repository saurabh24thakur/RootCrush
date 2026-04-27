import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, BarChart2, CheckCircle2, Clock, TrendingUp, Zap, Shield, AlertTriangle } from 'lucide-react';
import { fetchIncidentStats, fetchIncidents } from '@/api/incidentApi';
import { fetchMTTR } from '@/api/mttrApi';
import { useAuthStore } from '@/store/authStore';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

const DashboardPage = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

  const { data: statsData } = useQuery({
    queryKey: ['stats'],
    queryFn: fetchIncidentStats,
  });

  const { data: incidentsData } = useQuery({
    queryKey: ['incidents', { limit: 5 }],
    queryFn: () => fetchIncidents({ limit: 5 }),
  });

  const { data: mttrData } = useQuery({
    queryKey: ['mttr', 30],
    queryFn: () => fetchMTTR(30),
  });

  const stats = statsData?.data;
  const incidents = Array.isArray(incidentsData?.data?.incidents) ? incidentsData.data.incidents : [];
  const mttr = mttrData?.data;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    if (hour < 17) return 'afternoon';
    return 'evening';
  };

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  const statCards = [
    {
      label: 'Total Analyses',
      value: stats?.totalCount || 0,
      icon: Activity,
      accent: 'bg-[#22c55e]/15 text-[#22c55e]',
    },
    {
      label: 'Resolved',
      value: stats?.byStatus?.resolved || 0,
      icon: CheckCircle2,
      accent: 'bg-[#3b82f6]/15 text-[#3b82f6]',
    },
    {
      label: 'Avg MTTR',
      value: mttr ? formatTime(mttr.averageMTTR) : '0 min',
      icon: Clock,
      accent: 'bg-[#f59e0b]/15 text-[#f59e0b]',
      trend: mttr?.improvement ? `${mttr.improvement > 0 ? '+' : ''}${mttr.improvement}%` : null,
    },
    {
      label: 'Auto-Detected',
      value: incidents.filter((i: any) => i.metadata?.autoDetected).length,
      icon: Zap,
      accent: 'bg-[#8b5cf6]/15 text-[#8b5cf6]',
    },
  ];

  const pieData = stats?.byErrorType && typeof stats.byErrorType === 'object'
    ? Object.entries(stats.byErrorType).map(([key, value]) => ({
        name: key.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
        value,
      }))
    : [];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="rounded-[32px] border border-white/10 bg-[#111111]/90 p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">
              Good {getGreeting()}, {user?.name?.split(' ')[0] || 'User'} 👋
            </p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Your AI incident command center</h1>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-[28px] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.24)]"
            >
              <div className="flex items-center justify-between">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-3xl ${stat.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-sm uppercase tracking-[0.22em] text-zinc-500">{stat.label}</span>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                {stat.trend && (
                  <div className={`flex items-center gap-1 text-sm ${stat.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                    <TrendingUp className="h-4 w-4" />
                    {stat.trend}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Incidents and Chart Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Incidents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-[32px] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.22)]"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[#22c55e]">Recent Activity</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Latest incidents</h2>
            </div>
          </div>
          <div className="mt-8 space-y-4">
            {incidents.slice(0, 5).map((incident: any, index: number) => (
              <motion.div
                key={incident._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="cursor-pointer rounded-[28px] border border-white/10 bg-[#0e0e0e]/95 p-5 transition hover:border-[#22c55e]/30"
                onClick={() => navigate(`/analyze/${incident._id}`)}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <p className="font-semibold text-white line-clamp-1">{incident.title || 'Untitled Incident'}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className={`rounded-full px-2 py-1 text-xs ${
                        incident.status === 'resolved' ? 'bg-green-500/20 text-green-400' :
                        incident.status === 'analyzing' ? 'bg-blue-500/20 text-blue-400 animate-pulse' :
                        incident.status === 'analyzed' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {incident.status}
                      </span>
                      {incident.metadata?.autoDetected && (
                        <span className="rounded-full bg-purple-500/20 px-2 py-1 text-xs text-purple-400">
                          ⚡ Auto
                        </span>
                      )}
                      <span className="text-xs text-zinc-500">
                        {new Date(incident.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Error Distribution Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="glass-card rounded-[32px] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.22)]"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-[#22c55e]">Error Distribution</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Where incidents originate</h2>
          </div>
          <div className="mt-8 h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  innerRadius={60}
                  paddingAngle={6}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#111111',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Quick Action and MTTR Widget Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Quick Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card rounded-[32px] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.22)]"
        >
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-white">Ready for new analysis?</h2>
            <p className="mt-2 text-zinc-400">Paste your error and get instant AI-powered root cause analysis</p>
            <button
              onClick={() => navigate('/analyze')}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#22c55e] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#16a34a]"
            >
              <Zap className="h-4 w-4" />
              New Analysis
            </button>
          </div>
        </motion.div>

        {/* MTTR Summary Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="glass-card rounded-[32px] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.22)]"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[#22c55e]">MTTR Summary</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">
                {mttr ? formatTime(mttr.averageMTTR) : 'No data'}
              </h2>
              <p className="mt-1 text-sm text-zinc-400">Average resolution time</p>
            </div>
            <button
              onClick={() => navigate('/mttr')}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 hover:border-[#22c55e]/30 hover:text-[#22c55e]"
            >
              View Details
            </button>
          </div>
          {mttr && (
            <div className="mt-4 flex items-center gap-2">
              <TrendingUp className={`h-4 w-4 ${mttr.improvement >= 0 ? 'text-green-400' : 'text-red-400'}`} />
              <span className={`text-sm ${mttr.improvement >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {mttr.improvement > 0 ? '+' : ''}{mttr.improvement}% vs last period
              </span>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;
