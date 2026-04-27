import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, BarChart2, Clock3, TrendingDown, TrendingUp, Zap } from 'lucide-react';
import { fetchMTTR } from '@/api/mttrApi';
import { formatDuration } from '@/lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const dayOptions = [7, 14, 30, 90];

const MTTRPage = () => {
  const [selectedDays, setSelectedDays] = useState(30);

  const { data, isLoading } = useQuery({
    queryKey: ['mttr', selectedDays],
    queryFn: () => fetchMTTR(selectedDays),
  });

  const mttr = data?.data;

  const severityEntries = mttr ? Object.entries(mttr.mttrBySeverity) : [];
  const errorTypeEntries = mttr ? Object.entries(mttr.mttrByErrorType) : [];

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] border border-white/10 bg-[#111111]/90 p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">MTTR Analytics</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">Mean Time To Resolution</h1>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-400">Track how fast your team resolves incidents over time and by category.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {dayOptions.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDays(day)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${selectedDays === day ? 'bg-[#22c55e] text-black' : 'bg-white/5 text-zinc-300 hover:bg-white/10'}`}
              >
                {day}d
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        <div className="glass-card rounded-[28px] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.24)] xl:col-span-2">
          <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">Average MTTR</p>
          <p className="mt-3 text-4xl font-semibold text-white">{mttr ? formatDuration(mttr.averageMTTR) : '--'}</p>
          <p className="mt-2 text-sm text-zinc-400">Mean Time To Resolution</p>
        </div>
        <div className="glass-card rounded-[28px] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.24)] xl:col-span-1">
          <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">Fastest</p>
          <p className="mt-3 text-3xl font-semibold text-white">{mttr ? formatDuration(mttr.fastestResolution) : '--'}</p>
          <p className="mt-2 text-sm text-zinc-400">Best-case resolution</p>
        </div>
        <div className="glass-card rounded-[28px] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.24)] xl:col-span-1">
          <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">Slowest</p>
          <p className="mt-3 text-3xl font-semibold text-white">{mttr ? formatDuration(mttr.slowestResolution) : '--'}</p>
          <p className="mt-2 text-sm text-zinc-400">Longest resolution</p>
        </div>
        <div className="glass-card rounded-[28px] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.24)] xl:col-span-1">
          <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">Improvement</p>
          <p className={`mt-3 text-3xl font-semibold ${mttr?.improvement >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {mttr ? `${mttr.improvement > 0 ? '+' : ''}${mttr.improvement}%` : '--'}
          </p>
          <p className="mt-2 text-sm text-zinc-400">vs previous period</p>
        </div>
      </div>

      {mttr && mttr.totalResolved === 0 ? (
        <div className="rounded-[32px] border border-dashed border-white/10 bg-[#111111]/90 p-10 text-center text-white">
          <p className="text-2xl font-semibold">No MTTR data yet</p>
          <p className="mt-3 text-sm text-zinc-400">Resolve incidents so RootCrush can start tracking your performance.</p>
          <button
            type="button"
            onClick={() => window.location.assign('/history')}
            className="mt-6 rounded-full bg-[#22c55e] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#16a34a]"
          >
            Go to History
          </button>
        </div>
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-[32px] border border-white/10 bg-[#111111]/90 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">Resolution Time Trend</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Daily MTTR</h2>
              </div>
              <Zap className="h-5 w-5 text-[#22c55e]" />
            </div>
            <div className="mt-6 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mttr.mttrTrend} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                  <XAxis dataKey="date" stroke="#7c7c7c" tickLine={false} />
                  <YAxis stroke="#7c7c7c" tickLine={false} />
                  <Tooltip contentStyle={{ background: '#111111', border: '1px solid rgba(255,255,255,0.08)' }} />
                  <Line type="monotone" dataKey="avgMTTR" stroke="#22c55e" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-[#111111]/90 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">Average by error type</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Category impact</h2>
              </div>
              <BarChart2 className="h-5 w-5 text-[#22c55e]" />
            </div>
            <div className="mt-6 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={errorTypeEntries.map(([name, value]) => ({ name, value }))} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                  <XAxis dataKey="name" stroke="#7c7c7c" tickLine={false} />
                  <YAxis stroke="#7c7c7c" tickLine={false} />
                  <Tooltip contentStyle={{ background: '#111111', border: '1px solid rgba(255,255,255,0.08)' }} />
                  <Bar dataKey="value" radius={[12, 12, 0, 0]} fill="#22c55e" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-3">
        {severityEntries.map(([severity, average]) => (
          <div key={severity} className="rounded-[28px] border border-white/10 bg-[#111111]/90 p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">{severity}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{formatDuration(average)}</p>
            <p className="mt-2 text-sm text-zinc-400">Average MTTR</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MTTRPage;
