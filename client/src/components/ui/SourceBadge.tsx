interface SourceBadgeProps {
  autoDetected?: boolean;
  service?: string;
}

const SourceBadge = ({ autoDetected, service }: SourceBadgeProps) => {
  if (autoDetected) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
        ⚡ Auto-detected{service ? ` · ${service}` : ''}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-zinc-300">
      ✏️ Manual
    </span>
  );
};

export default SourceBadge;
