import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { loginUser } from '@/api/authApi';
import { useAuthStore } from '@/store/authStore';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      const response = await loginUser({ email, password });
      if (response.success) {
        const user = response.data.user;
        login(response.token, user);
        toast.success(`Welcome back, ${user.name}!`);
        navigate('/dashboard');
      } else {
        toast.error('Login failed.');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-10 text-white sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-10 rounded-[36px] border border-white/10 bg-[#111111]/95 p-10 shadow-[0_40px_120px_rgba(0,0,0,0.25)] lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-6 max-w-xl">
          <div className="inline-flex items-center gap-3 rounded-full bg-[#22c55e]/10 px-4 py-2 text-sm text-[#22c55e]">
            RootCrush
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold text-white">Welcome back.</h1>
            <p className="text-sm leading-7 text-zinc-400">Sign in to continue analyzing incidents with intelligent AI and historical context.</p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-[#0e0e0e]/95 p-6">
            <p className="text-sm text-zinc-300">Secure access for teams that want incident analysis built for engineers.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6 rounded-[32px] bg-[#0e0e0e]/95 p-8 shadow-[0_25px_90px_rgba(0,0,0,0.25)]">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm text-zinc-300">Email</label>
            <input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
              className="w-full rounded-3xl border border-white/10 bg-[#111111] px-4 py-3 text-sm text-white outline-none transition focus:border-[#22c55e]"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm text-zinc-300">Password</label>
            <input
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
              className="w-full rounded-3xl border border-white/10 bg-[#111111] px-4 py-3 text-sm text-white outline-none transition focus:border-[#22c55e]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#22c55e] px-5 py-4 text-sm font-semibold text-black transition hover:bg-[#16a34a] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
          <p className="text-center text-sm text-zinc-500">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-[#22c55e] hover:text-[#16a34a]">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
