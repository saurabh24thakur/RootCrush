interface ConfidenceBarProps {
  confidence: number;
  label?: string;
}

const ConfidenceBar = ({ confidence, label }: ConfidenceBarProps) => {
  const percentage = Math.round(confidence * 100);
  const color = percentage >= 80 ? 'bg-emerald-400' : percentage >= 50 ? 'bg-yellow-400' : 'bg-red-400';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs font-semibold text-zinc-300">
        <span>{label || 'Confidence'}</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/10">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${percentage}%`, transition: 'width 1s ease-out' }} />
      </div>
    </div>
  );
};

export default ConfidenceBar;
