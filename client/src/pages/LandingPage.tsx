import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle, Sparkles, ShieldCheck, TrendingUp, Zap } from 'lucide-react';

const landingAnalytics = [
  {
    label: 'Smart Pattern Detection',
    description: 'Finds similar past incidents instantly using vector search.',
    icon: Sparkles,
  },
  {
    label: 'Confidence Scoring',
    description: 'Every root cause comes with AI confidence percentage.',
    icon: TrendingUp,
  },
  {
    label: 'Self-Learning System',
    description: 'Gets smarter with every resolved incident.',
    icon: ShieldCheck,
  },
  {
    label: 'Step-by-Step Fixes',
    description: 'Actionable fixes with code snippets and rollback steps.',
    icon: Zap,
  },
  {
    label: 'Private & Secure',
    description: 'Your incidents are completely private and isolated.',
    icon: ShieldCheck,
  },
  {
    label: 'Blazing Fast Analysis',
    description: 'Powered by Groq - results in under 3 seconds.',
    icon: TrendingUp,
  },
];

const proof = ['Stripe', 'Vercel', 'Figma', 'Datadog', 'Linear', 'HashiCorp'];

const steps = [
  { title: 'Paste Error', detail: 'Upload logs, stack traces, or alerts.', icon: Zap },
  { title: 'AI Analyzes', detail: 'RootCrush identifies the real cause.', icon: Sparkles },
  { title: 'Find Pattern', detail: 'History-aware incident matching.', icon: PlayCircle },
  { title: 'Get Fix', detail: 'Actionable fixes with confidence.', icon: ShieldCheck },
];

const LandingPage = () => {
  return (
    <div className="relative overflow-hidden bg-[#090909] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.22),transparent_38%)]" />
      <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-10 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 shadow-[0_20px_80px_rgba(0,0,0,0.14)]">
              Trusted by engineers at the world’s fastest teams
            </div>
            <div className="space-y-6">
              <div className="space-y-4">
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-5xl font-black leading-[1.05] tracking-[-0.05em] text-white md:text-6xl lg:text-7xl"
                >
                  Stop Guessing.
                  <br />
                  Start Crushing Root Causes.
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl"
                >
                  AI-powered incident analysis that learns from your history and delivers answers in seconds, not hours.
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/register"
                  className="inline-flex items-center gap-3 rounded-full bg-[#22c55e] px-6 py-4 text-sm font-semibold text-black shadow-glow-button transition hover:bg-[#16a34a]"
                >
                  Start Analyzing Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/chat"
                  className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white/90 transition hover:border-[#22c55e]/30 hover:bg-white/10"
                >
                  <PlayCircle className="h-4 w-4" />
                  Watch Demo
                </Link>
              </motion.div>
            </div>
          </motion.section>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[#111111]/80 p-6 shadow-[0_30px_160px_rgba(0,0,0,0.45)]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.16),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_40%)]" />
            <div className="relative grid gap-5 rounded-[32px] border border-white/10 bg-[#131313]/95 p-6 lg:p-8">
              <div className="flex items-center justify-between text-sm text-zinc-400">
                <span className="rounded-full bg-white/5 px-3 py-1">Realtime incident preview</span>
                <span className="rounded-full bg-[#22c55e]/10 px-3 py-1 text-[#22c55e]">AI + RAG</span>
              </div>
              <div className="space-y-4">
                <div className="rounded-3xl bg-[#0b0b0b] p-5 shadow-[0_20px_70px_rgba(0,0,0,0.25)]">
                  <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Error input</p>
                  <div className="mt-4 rounded-3xl bg-[#111111] p-5 text-sm leading-7 text-zinc-200">
                    <div className="space-y-2 text-sm text-zinc-400">
                      <p className="font-medium text-white">Database Connection Error</p>
                      <p>connect ECONNREFUSED 127.0.0.1:5432</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-3xl bg-[#0b0b0b] p-5 shadow-[0_20px_70px_rgba(0,0,0,0.25)]">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm text-zinc-400">Analysis result</span>
                    <span className="rounded-full bg-[#22c55e]/10 px-3 py-1 text-sm text-[#22c55e]">92% confident</span>
                  </div>
                  <div className="space-y-3 text-sm text-zinc-200">
                    <p className="font-semibold text-white">Root cause:</p>
                    <p>Database connection pool exhausted during burst load due to missing retry logic.</p>
                    <div className="rounded-3xl bg-[#111111] p-4 text-xs text-zinc-300">
                      <span className="block">Suggested fix:</span>
                      <code className="mt-2 block rounded-2xl bg-[#0f0f0f] p-3 text-[0.82rem] text-emerald-300">Add connection retry and exponential backoff for DB clients.</code>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 overflow-hidden rounded-[32px] border border-white/10 bg-[#111111]/80 py-5 px-4"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Trusted by engineers at</p>
            <div className="flex items-center gap-2 overflow-hidden text-sm text-zinc-400">
              <div className="flex animate-marquee gap-10 whitespace-nowrap">
                {proof.map((brand) => (
                  <span key={brand} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
                    {brand}
                  </span>
                ))}
                {proof.map((brand) => (
                  <span key={`${brand}-mirror`} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <section className="mt-20 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]">The Problem</p>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">Why your team still wastes time on the same bugs</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-card rounded-[28px] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.2)]">
                <h3 className="text-xl font-semibold text-white">30-50% of debugging time wasted</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">Recurring issues take developer attention away from real product work.</p>
              </div>
              <div className="glass-card rounded-[28px] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.2)]">
                <h3 className="text-xl font-semibold text-white">Incidents scattered everywhere</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">Jira, Slack, Notion, and logs are all split, so nothing is connected.</p>
              </div>
              <div className="glass-card rounded-[28px] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.2)]">
                <h3 className="text-xl font-semibold text-white">Generic LLMs hallucinate</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">They forget your system and produce answers without context.</p>
              </div>
              <div className="glass-card rounded-[28px] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.2)]">
                <h3 className="text-xl font-semibold text-white">Status pages aren't enough</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">Your incident history should improve accuracy, not just record failures.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[36px] border border-white/10 bg-[#111111]/90 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]"
          >
            <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-[#22c55e]">How RootCrush Works</h3>
            <div className="mt-8 grid gap-5">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="flex gap-5 rounded-[28px] border border-white/10 bg-[#0f0f0f]/90 p-5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-[#22c55e]/10 text-[#22c55e]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">Step {index + 1}</p>
                      <p className="mt-2 text-xl font-semibold text-white">{step.title}</p>
                      <p className="mt-2 text-sm leading-7 text-zinc-400">{step.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </section>

        <section className="mt-20 space-y-10">
          <div className="space-y-4 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]">Everything you need</p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Everything you need to crush bugs faster</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {landingAnalytics.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.label}
                  whileHover={{ y: -4 }}
                  className="glass-card rounded-[28px] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.18)] transition-transform"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-[#22c55e]/10 text-[#22c55e]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{feature.label}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="mt-20 rounded-[36px] border border-white/10 bg-[#111111]/90 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.22)]">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.28em] text-[#22c55e]">See RootCrush in Action</p>
              <h2 className="text-4xl font-semibold text-white">A living preview of the incident workflow</h2>
              <p className="max-w-xl text-sm leading-7 text-zinc-400">
                Paste errors, watch the analysis populate, and see confidence bars animate while RootCrush surfaces root cause insights from your history.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0b0b0b]/95 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.24)]">
              <div className="mb-6 flex items-center justify-between rounded-3xl bg-[#111111] p-4 text-sm text-zinc-300">
                <span>Incident Preview</span>
                <span className="rounded-full bg-white/5 px-3 py-1">Live</span>
              </div>
              <div className="space-y-5">
                <div className="rounded-[28px] bg-[#111111] p-5 text-sm text-zinc-300">
                  <p className="text-sm font-semibold text-white">Error</p>
                  <p className="mt-3 leading-7 text-zinc-400">Unhandled promise rejection: Failed to fetch analytics payload from internal API.</p>
                </div>
                <div className="rounded-[28px] bg-[#111111] p-5 text-sm text-zinc-300">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="font-semibold text-white">Root Causes</p>
                    <span className="text-xs uppercase tracking-[0.24em] text-zinc-500">92% confident</span>
                  </div>
                  <div className="space-y-3">
                    <div className="rounded-3xl bg-[#0e0e0e] p-4">
                      <p className="font-semibold text-white">1. Network retries missing</p>
                      <div className="mt-2 h-2 rounded-full bg-white/10">
                        <div className="h-2 rounded-full bg-[#22c55e]" style={{ width: '92%' }} />
                      </div>
                    </div>
                    <div className="rounded-3xl bg-[#0e0e0e] p-4">
                      <p className="font-semibold text-white">2. DB connection pool starvation</p>
                      <div className="mt-2 h-2 rounded-full bg-white/10">
                        <div className="h-2 rounded-full bg-[#3b82f6]" style={{ width: '75%' }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="rounded-[28px] bg-[#111111] p-5 text-sm text-zinc-300">
                  <p className="font-semibold text-white">Suggested Fixes</p>
                  <div className="mt-4 rounded-3xl bg-[#0e0e0e] p-4 text-[0.92rem] leading-7">
                    <p>• Add retry/backoff when the database gateway is unavailable.</p>
                    <p>• Increase pool limits or enforce queue backpressure.</p>
                    <p>• Add alert rule for repeated 503 spikes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20 rounded-[36px] border border-white/10 bg-[#111111]/90 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.22)]">
          <div className="mb-8 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]">Why not just use ChatGPT?</p>
            <h2 className="mt-4 text-4xl font-semibold text-white">RootCrush was built for incident intelligence</h2>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/10">
            <div className="grid grid-cols-1 gap-4 border-b border-white/10 bg-[#0f0f0f] p-5 text-sm uppercase tracking-[0.2em] text-zinc-400 sm:grid-cols-[1.1fr_1fr_1fr]">
              <span>Feature</span>
              <span className="text-center">ChatGPT</span>
              <span className="text-center">RootCrush</span>
            </div>
            <div className="divide-y divide-white/5">
              {[
                ['Memory of your incidents', '❌', '✅'],
                ['Learns from history', '❌', '✅'],
                ['Self-improving', '❌', '✅'],
                ['Private & secure', '❌', '✅'],
                ['Confidence scores', '❌', '✅'],
                ['Automation ready', '❌', '✅'],
              ].map(([label, chat, root], index) => (
                <div key={label} className="grid grid-cols-1 gap-4 p-5 text-sm text-zinc-300 sm:grid-cols-[1.1fr_1fr_1fr] sm:items-center">
                  <span>{label}</span>
                  <span className="text-center text-zinc-400">{chat}</span>
                  <span className="text-center text-[#22c55e]">{root}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-20 rounded-[36px] border border-white/10 bg-[#111111]/95 p-10 text-center shadow-[0_40px_120px_rgba(0,0,0,0.22)]">
          <h2 className="text-4xl font-semibold text-white">Ready to crush your first bug?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-400">RootCrush gives you AI analysis, past incident memory, and guided fixes in one secure platform.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center">
            <Link to="/register" className="inline-flex items-center gap-3 rounded-full bg-[#22c55e] px-8 py-4 text-sm font-semibold text-black transition hover:bg-[#16a34a]">
              Get Started Free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/chat" className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10">
              Launch App
            </Link>
          </div>
        </section>

        <footer className="mt-20 border-t border-white/10 pt-10 text-center text-sm text-zinc-500">
          <p>RootCrush — Built with ❤️ for Engineers.</p>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
