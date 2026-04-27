import { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

const EmptyState = ({ icon, title, description, actionLabel, onAction }: EmptyStateProps) => {
  return (
    <div className="grid min-h-[360px] place-items-center rounded-[32px] border border-white/10 bg-[#111111]/90 p-10 text-center text-white">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/5 text-[#22c55e]">
        {icon}
      </div>
      <h2 className="mt-6 text-3xl font-semibold">{title}</h2>
      <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-400">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex rounded-full bg-[#22c55e] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#16a34a]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
