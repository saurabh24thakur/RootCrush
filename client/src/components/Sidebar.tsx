import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Sparkles, Clock3, LogOut, Settings2 } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

const navItems = [
  { label: 'Dashboard', icon: Home, path: '/dashboard' },
  { label: 'Analyze', icon: Sparkles, path: '/analyze' },
  { label: 'History', icon: Clock3, path: '/history' },
];

const Sidebar = () => {
  const location = useLocation();
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  return (
    <div className="sticky top-6 flex h-[calc(100vh-96px)] flex-col justify-between rounded-[32px] border border-white/10 bg-[#111111]/95 p-5 shadow-[0_24px_90px_rgba(0,0,0,0.18)]">
      <div className="space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-3 rounded-3xl bg-[#111111] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_rgba(0,0,0,0.3)]">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#22c55e]/10 text-[#22c55e]">RC</span>
            <span>RootCrush</span>
          </div>
          <p className="text-sm text-zinc-400">Fast incident analysis with AI intelligence and historical memory.</p>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive ? 'bg-[#22c55e]/15 text-white shadow-[0_10px_30px_rgba(34,197,94,0.12)]' : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-white/10 pt-4">
        <div className="flex items-center gap-3 rounded-3xl bg-white/3 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#22c55e]/10 text-[#22c55e]">S</div>
          <div>
            <p className="text-sm font-semibold text-white">{user?.name || 'Saurabh'}</p>
            <p className="text-xs text-zinc-500">{user?.email || 'saurabh@rootcrush.com'}</p>
          </div>
        </div>
        <button
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="flex w-full items-center justify-center gap-2 rounded-3xl bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:bg-white/10"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
        <button className="flex w-full items-center justify-center gap-2 rounded-3xl bg-[#111111] px-4 py-3 text-sm text-zinc-200 transition hover:bg-white/5">
          <Settings2 className="h-4 w-4" />
          Settings
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
