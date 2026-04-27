import { FormEvent, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, UploadCloud, Cpu, Sparkles, Code2, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';
import { createIncident } from '@/api/incidentApi';

const AnalyzePage = () => {
  const [title, setTitle] = useState('');
  const [errorText, setErrorText] = useState('');
  const [errorType, setErrorType] = useState('log');
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('');
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: createIncident,
    onSuccess: (response) => {
      if (response.success) {
        toast.success('Analysis started...');
        navigate(`/analyze/${response.data.id}`);
      } else {
        toast.error(response.message || 'Unable to create analysis.');
      }
    },
    onError: () => {
      toast.error('Failed to start analysis.');
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!errorText.trim() && !file) {
      toast.error('Please paste an error or upload a file');
      return;
    }

    if (file && file.size > 10 * 1024 * 1024) {
      toast.error('File size must be 10MB or smaller');
      return;
    }

    mutation.mutate({
      title: title.trim() || 'New analysis',
      errorText: errorText.trim(),
      errorType,
      file: file || undefined,
    });
  };

  return (
    <div className="space-y-8">
      <div className="glass-card rounded-4xl border border-white/10 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.22)]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">New Analysis</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">Paste your error. Get the root cause.</h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Upload logs, stack traces, alerts, or metrics and let RootCrush analyze them with AI.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-zinc-300">
            <UploadCloud className="h-4 w-4 text-[#22c55e]" />
            Paste or upload logs
          </span>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 space-y-6"
        >
          <div className="rounded-[28px] border border-white/10 bg-[#0b0b0b] p-5">
            <div className="grid gap-4 lg:grid-cols-[1.5fr_0.9fr]">
              <div className="space-y-3">
                <label className="text-sm text-zinc-300">Optional title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Incident title (optional)"
                  className="w-full rounded-3xl border border-white/10 bg-[#111111] px-4 py-3 text-sm text-white outline-none focus:border-[#22c55e]"
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm text-zinc-300">Error type</label>
                <div className="relative rounded-3xl border border-white/10 bg-[#111111] px-4 py-3 text-sm text-white">
                  <select
                    value={errorType}
                    onChange={(e) => setErrorType(e.target.value)}
                    className="w-full bg-transparent text-sm text-white outline-none appearance-none cursor-pointer"
                  >
                    <option value="log">Log</option>
                    <option value="stack_trace">Stack Trace</option>
                    <option value="alert">Alert</option>
                    <option value="metrics">Metrics</option>
                    <option value="other">Other</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                </div>
              </div>
            </div>

            <textarea
              value={errorText}
              onChange={(e) => setErrorText(e.target.value)}
              rows={10}
              placeholder="Paste your error, stack trace, or log here..."
              className="min-h-55 w-full resize-none rounded-3xl border border-white/10 bg-[#111111] p-5 text-sm text-white outline-none transition focus:border-[#22c55e]"
            />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <label className="flex cursor-pointer items-center gap-3 rounded-full border border-white/10 bg-[#111111] px-4 py-3 text-sm text-zinc-300 transition hover:border-[#22c55e]">
                <UploadCloud className="h-4 w-4 text-[#22c55e]" />
                <span>{fileName || 'Upload file'}</span>
                <input type="file" accept=".txt,.log,.json,.png,.jpg" className="hidden" onChange={handleFileChange} />
              </label>
              <button
                type="submit"
                disabled={mutation.status === 'pending'}
                className="inline-flex items-center gap-2 rounded-full bg-[#22c55e] px-6 py-4 text-sm font-semibold text-black transition hover:bg-[#16a34a] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {mutation.status === 'pending' ? 'Analyzing…' : 'Analyze now'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.form>

        <motion.div
          className="glass-card rounded-4xl border border-white/10 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.22)]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">Preview</p>
              <h2 className="text-3xl font-semibold text-white">What the analysis output can look like</h2>
              <p className="text-sm leading-7 text-zinc-400">RootCrush shows root cause summaries, confidence scores, and fix suggestions in a single incident record.</p>
            </div>
            <div className="rounded-[28px] bg-[#0c0c0c] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.24)]">
              <div className="space-y-5">
                <div className="rounded-3xl border border-white/10 bg-[#111111] p-5">
                  <p className="text-sm text-zinc-400">Root Cause Summary</p>
                  <p className="mt-3 text-sm leading-7 text-zinc-200">
                    The issue is caused by intermittent database connection failures when the pool is exhausted during rapid replay. Add retry logic and backpressure to stabilize the service.
                  </p>
                </div>
                <div className="space-y-3 rounded-3xl border border-white/10 bg-[#111111] p-5">
                  <p className="font-semibold text-white">Confidence Breakdown</p>
                  {[
                    { label: 'Connection retries', percent: 92, color: '#22c55e' },
                    { label: 'Pool exhaustion', percent: 75, color: '#3b82f6' },
                    { label: 'Timeout spikes', percent: 53, color: '#f59e0b' },
                  ].map((item) => (
                    <div key={item.label} className="space-y-2">
                      <div className="flex items-center justify-between text-sm text-zinc-300">
                        <span>{item.label}</span>
                        <span>{item.percent}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10">
                        <div className="h-2 rounded-full" style={{ width: `${item.percent}%`, background: item.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalyzePage;
