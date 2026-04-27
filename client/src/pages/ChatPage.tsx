import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { useMutation } from '@tanstack/react-query';
import { createIncident, fetchIncidentById } from '@/api/incidentApi';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI incident analyzer. Paste an error message, stack trace, or log, and I\'ll help you identify the root cause and suggest fixes.',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [incidentId, setIncidentId] = useState<string | null>(null);
  const [analysisStatus, setAnalysisStatus] = useState<'analyzing' | 'analyzed' | 'failed' | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const mutation = useMutation({
    mutationFn: createIncident,
    onSuccess: (data) => {
      const incidentId = data?.data?.id;
      if (!incidentId) {
        toast.error('Unexpected response from the backend.');
        return;
      }

      setIncidentId(incidentId);
      setAnalysisStatus('analyzing');

      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Analysis started! I\'m processing your error. This may take a few moments...',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    },
    onError: () => {
      toast.error('Failed to analyze. Please try again.');
      setAnalysisStatus('failed');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Start analysis
    mutation.mutate({
      title: 'Chat Analysis',
      errorText: input,
      errorType: 'log',
    });
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (incidentId && analysisStatus === 'analyzing') {
      interval = setInterval(async () => {
        try {
          const incident = await fetchIncidentById(incidentId);
          const current = incident?.data;
          if (!current) return;

          if (current.status === 'analyzed') {
            clearInterval(interval);
            setAnalysisStatus('analyzed');

            const rootCauses = current.analysis?.rootCauses || [];
            const fixes = current.analysis?.suggestedFixes || [];
            const confidence = current.analysis?.confidenceScore ?? 0;

            const summary: string[] = [];
            if (rootCauses.length) {
              summary.push(`Root cause: ${rootCauses[0].cause || 'Unknown'}`);
            }
            if (fixes.length) {
              summary.push(`Suggested fix: ${fixes[0].steps?.join(' ') || fixes[0].codeSnippet || 'Review the analysis.'}`);
            }
            summary.push(`Confidence: ${confidence}%`);

            setMessages((prev) => [
              ...prev,
              {
                id: Date.now().toString(),
                role: 'assistant',
                content: summary.join('\n\n'),
                timestamp: new Date(),
              },
            ]);
          }

          if (current.status === 'draft') {
            clearInterval(interval);
            setAnalysisStatus('failed');
            setMessages((prev) => [
              ...prev,
              {
                id: Date.now().toString(),
                role: 'assistant',
                content: 'Analysis failed. Please try again later.',
                timestamp: new Date(),
              },
            ]);
          }
        } catch (err) {
          console.error('Polling error:', err);
        }
      }, 2500);
    }

    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

    return () => clearInterval(interval);
  }, [incidentId, analysisStatus]);

  return (
    <div className="flex h-screen flex-col bg-[#0a0a0a]">
      {/* Header */}
      <div className="border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-4xl items-center px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#22c55e]">
              <Sparkles className="h-5 w-5 text-black" />
            </div>
            <h1 className="text-lg font-semibold text-white">RootCrush AI</h1>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto max-w-4xl space-y-6">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`flex gap-4 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex max-w-[80%] gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    message.role === 'user' ? 'bg-[#22c55e]' : 'bg-white/10'
                  }`}>
                    {message.role === 'user' ? (
                      <User className="h-4 w-4 text-black" />
                    ) : (
                      <Bot className="h-4 w-4 text-[#22c55e]" />
                    )}
                  </div>
                  <div className={`rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-[#22c55e] text-black'
                      : 'bg-white/10 text-white'
                  }`}>
                    <div className="whitespace-pre-wrap text-sm">{message.content}</div>
                    <div className={`mt-2 text-xs ${
                      message.role === 'user' ? 'text-black/70' : 'text-white/50'
                    }`}>
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-white/10 bg-[#0a0a0a]/80 p-4">
        <div className="mx-auto max-w-4xl">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <div className="flex-1">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste your error message here..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/50 focus:border-[#22c55e] focus:outline-none"
                rows={1}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
              />
            </div>
            <button
              type="submit"
              disabled={!input.trim() || mutation.status === 'pending'}
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#22c55e] text-black transition hover:bg-[#16a34a] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;