const AnalysisThinking = () => {
  return (
    <div className="rounded-[32px] border border-white/10 bg-[#0f0f0f]/90 p-8 text-center text-white shadow-[0_20px_90px_rgba(0,0,0,0.25)]">
      <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]">Analysis in progress</p>
      <h2 className="mt-4 text-3xl font-semibold">RootCrush is analyzing your error...</h2>
      <p className="mt-3 text-sm text-zinc-400">This may take a moment for complex errors.</p>
      <div className="mt-8 flex items-center justify-center gap-3 text-4xl">
        <span className="inline-flex h-4 w-4 animate-bounce rounded-full bg-[#22c55e]" />
        <span className="inline-flex h-4 w-4 animate-bounce delay-150 rounded-full bg-[#22c55e]" />
        <span className="inline-flex h-4 w-4 animate-bounce delay-300 rounded-full bg-[#22c55e]" />
      </div>
    </div>
  );
};

export default AnalysisThinking;
