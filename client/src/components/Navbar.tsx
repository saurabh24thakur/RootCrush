import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-4 xl:px-10">
        <Link to="/chat" className="inline-flex items-center gap-3 text-lg font-semibold tracking-tight text-white">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-[#22c55e]/15 text-[#22c55e]">RC</span>
          RootCrush
        </Link>
        <button className="flex items-center gap-2 rounded-3xl bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:bg-white/10 xl:hidden">
          <Menu className="h-4 w-4" />
          Menu
        </button>
      </div>
    </header>
  );
};

export default Navbar;
