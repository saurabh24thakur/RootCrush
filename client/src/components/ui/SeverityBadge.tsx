const severityStyles: Record<string, string> = {
  critical: 'bg-red-500/15 text-red-300',
  high: 'bg-orange-500/15 text-orange-300',
  medium: 'bg-yellow-500/15 text-yellow-300',
  low: 'bg-emerald-500/15 text-emerald-300',
};

interface SeverityBadgeProps {
  severity: 'critical' | 'high' | 'medium' | 'low';
}

const SeverityBadge = ({ severity }: SeverityBadgeProps) => {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${severityStyles[severity]}`}>
      • {severity}
    </span>
  );
};

export default SeverityBadge;
