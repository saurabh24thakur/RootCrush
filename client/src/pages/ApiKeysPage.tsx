import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Copy, Plus, Trash2, Terminal, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { createApiKey, deleteApiKey, fetchApiKeys } from '@/api/apiKeyApi';
import ErrorCodeBlock from '@/components/ui/ErrorCodeBlock';

const ApiKeysPage = () => {
  const queryClient = useQueryClient();
  const [name, setName] = useState('');
  const [createdKey, setCreatedKey] = useState<string | null>(null);
  const [createdKeyName, setCreatedKeyName] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['apiKeys'],
    queryFn: fetchApiKeys,
  });

  const keys = data?.data || [];

  const createMutation = useMutation({
    mutationFn: ({ name }: { name: string }) => createApiKey(name),
    onSuccess: (response) => {
      if (response.success) {
        setCreatedKey(response.data.key);
        setCreatedKeyName(response.data.name);
        setName('');
        queryClient.invalidateQueries(['apiKeys']);
        toast.success('API key created. Copy it now.');
      }
    },
    onError: () => {
      toast.error('Failed to create API key.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteApiKey(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['apiKeys']);
      toast.success('API key deleted');
    },
    onError: () => {
      toast.error('Failed to delete key.');
    },
  });

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] border border-white/10 bg-[#111111]/90 p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">API Keys</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">Automatic error monitoring</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400">
              Generate a key once, add it to your app, and RootCrush will automatically ingest errors for analysis.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-full bg-[#22c55e] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#16a34a]"
          >
            <Plus className="h-4 w-4" />
            Generate key
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.7fr_0.9fr]">
        <div className="rounded-[32px] border border-white/10 bg-[#111111]/90 p-8">
          <div className="space-y-4">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">Create new API key</p>
              <p className="mt-2 text-sm text-zinc-400">Use this key in your app to send errors to RootCrush for automatic analysis.</p>
            </div>
            <div className="space-y-4">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Key name (e.g. Production App)"
                className="w-full rounded-[24px] border border-white/10 bg-[#0b0b0b] px-4 py-3 text-sm text-white outline-none focus:border-[#22c55e]"
              />
              <button
                type="button"
                disabled={!name.trim() || createMutation.isLoading}
                onClick={() => createMutation.mutate({ name: name.trim() })}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22c55e] px-5 py-4 text-sm font-semibold text-black transition hover:bg-[#16a34a] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {createMutation.isLoading ? 'Generating…' : 'Create new key'}
              </button>
            </div>
          </div>

          {createdKey && (
            <div className="mt-8 rounded-[28px] border border-yellow-500/20 bg-[#141414] p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-yellow-400">Copy this key now</p>
                  <p className="mt-2 text-sm text-zinc-300">
                    {createdKeyName} key will not be shown again after you leave this page.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(createdKey)}
                  className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-2 text-sm font-semibold text-black"
                >
                  <Copy className="h-4 w-4" /> Copy
                </button>
              </div>
              <div className="mt-6 rounded-[24px] bg-black/70 p-5 text-sm text-yellow-100">
                <div className="overflow-x-auto text-ellipsis whitespace-pre-wrap break-all font-mono">{createdKey}</div>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-[32px] border border-white/10 bg-[#111111]/90 p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">Active keys</p>
              <p className="mt-2 text-sm text-zinc-400">Manage API keys for auto error ingestion.</p>
            </div>
            <span className="rounded-full bg-white/5 px-3 py-2 text-xs text-zinc-300">{keys.length} keys</span>
          </div>

          <div className="mt-8 space-y-4">
            {isLoading ? (
              <div className="space-y-3">
                <div className="h-16 rounded-[24px] bg-white/5 animate-pulse" />
                <div className="h-16 rounded-[24px] bg-white/5 animate-pulse" />
              </div>
            ) : keys.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-white/10 bg-[#0b0b0b] p-8 text-center text-sm text-zinc-400">
                No API keys yet. Create one to start auto-monitoring.
              </div>
            ) : (
              keys.map((key: any) => (
                <div key={key._id} className="flex flex-col gap-4 rounded-[24px] border border-white/10 bg-[#0b0b0b] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-white">{key.name}</p>
                    <p className="mt-2 text-sm text-zinc-400">{key.createdAt ? new Date(key.createdAt).toLocaleDateString() : 'Created recently'}</p>
                    <p className="mt-2 text-sm text-zinc-400">{key.totalRequests || 0} requests</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyToClipboard(`rc_${key._id.slice(0, 10)}...`)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:bg-white/10"
                    >
                      <Copy className="h-4 w-4" /> Copy preview
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteMutation.mutate(key._id)}
                      className="inline-flex items-center gap-2 rounded-full bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/15"
                    >
                      <Trash2 className="h-4 w-4" /> Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="rounded-[32px] border border-white/10 bg-[#111111]/90 p-8">
        <div className="flex items-center gap-3 text-sm uppercase tracking-[0.28em] text-[#22c55e]">
          <CheckCircle2 className="h-4 w-4" />
          Integration guide
        </div>
        <div className="mt-6 space-y-6">
          <p className="text-sm text-zinc-400">Use the key above in your application to ingest errors directly into RootCrush.</p>
          <div className="space-y-4 rounded-[24px] bg-[#0b0b0b] p-6">
            <p className="font-semibold text-white">Node.js</p>
            <ErrorCodeBlock
              language="bash"
              code={`curl -X POST http://localhost:5000/api/keys/ingest/YOUR_API_KEY_HERE \
  -H "Content-Type: application/json" \
  -d '{"errorText":"Unhandled exception in payment service","errorType":"alert","service":"payments","environment":"production"}'`}
            />
          </div>
          <div className="space-y-4 rounded-[24px] bg-[#0b0b0b] p-6">
            <p className="font-semibold text-white">Python</p>
            <ErrorCodeBlock
              language="python"
              code={
`import requests

response = requests.post(
  'http://localhost:5000/api/keys/ingest/YOUR_API_KEY_HERE',
  json={
    'errorText': 'Unhandled exception in payment service',
    'errorType': 'alert',
    'service': 'payments',
    'environment': 'production'
  }
)
print(response.json())`
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeysPage;
