import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="grid min-h-screen place-items-center bg-[#090909] px-4 py-10 text-white">
      <div className="max-w-xl rounded-[36px] border border-white/10 bg-[#111111]/95 p-10 text-center shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
        <p className="text-sm uppercase tracking-[0.3em] text-[#22c55e]">404</p>
        <h1 className="mt-6 text-5xl font-semibold text-white">Page not found</h1>
        <p className="mt-4 text-sm leading-7 text-zinc-400">The route you are trying to reach doesn’t exist yet. Return to chat or head back home.</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link to="/" className="rounded-full bg-[#111111] px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10">
            Back home
          </Link>
          <Link to="/chat" className="rounded-full bg-[#22c55e] px-6 py-4 text-sm font-semibold text-black transition hover:bg-[#16a34a]">
            Go to chat
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
