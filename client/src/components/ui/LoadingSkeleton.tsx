interface LoadingSkeletonProps {
  lines?: number;
  className?: string;
}

const LoadingSkeleton = ({ lines = 4, className = '' }: LoadingSkeletonProps) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <div key={index} className="h-4 rounded-full bg-white/5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] animate-pulse" />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
