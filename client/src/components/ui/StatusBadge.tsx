const statusStyles: Record<string, string> = {
  draft: 'bg-gray-800/80 text-gray-200',
  analyzing: 'bg-blue-500/15 text-blue-300 animate-pulse',
  analyzed: 'bg-amber-500/15 text-amber-300',
  resolved: 'bg-emerald-500/15 text-emerald-300',
};

interface StatusBadgeProps {
  status: 'draft' | 'analyzing' | 'analyzed' | 'resolved';
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}>
      <span className="h-2.5 w-2.5 rounded-full bg-current" />
      {status}
    </span>
  );
};

export default StatusBadge;
