import { useState } from 'react';

interface ErrorCodeBlockProps {
  code: string;
  language?: string;
}

const ErrorCodeBlock = ({ code, language }: ErrorCodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative rounded-[28px] border border-white/10 bg-[#0b0b0b] p-5">
      <button
        type="button"
        onClick={handleCopy}
        className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200 transition hover:bg-white/10"
      >
        {copied ? 'Copied!' : 'Copy'}
      </button>
      {language && <div className="mb-3 text-xs uppercase tracking-[0.3em] text-zinc-500">{language}</div>}
      <pre className="max-h-[280px] overflow-auto whitespace-pre-wrap break-words text-sm leading-6 text-zinc-100">
        {code}
      </pre>
    </div>
  );
};

export default ErrorCodeBlock;
