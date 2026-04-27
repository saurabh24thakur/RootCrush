import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { registerUser } from '@/api/authApi';
import { useAuthStore } from '@/store/authStore';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords must match.');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }
    if (name.length < 2) {
      toast.error('Name must be at least 2 characters.');
      return;
    }
    if (!email.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    try {
      const response = await registerUser({ name, email, password });
      if (response.success) {
        const user = response.data.user;
        login(response.token, user);
        toast.success('Welcome to RootCrush!');
        navigate('/dashboard');
      } else {
        toast.error('Registration failed.');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Registration failed.');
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
            <h1 className="text-4xl font-semibold text-white">Create your account.</h1>
            <p className="text-sm leading-7 text-zinc-400">Sign up and start analyzing your errors with historic accuracy and instant fixes.</p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-[#0e0e0e]/95 p-6">
            <p className="text-sm text-zinc-300">Built for engineers who want fast, secure, and intelligent incident resolution.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6 rounded-[32px] bg-[#0e0e0e]/95 p-8 shadow-[0_25px_90px_rgba(0,0,0,0.25)]">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm text-zinc-300">Name</label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              required
              className="w-full rounded-3xl border border-white/10 bg-[#111111] px-4 py-3 text-sm text-white outline-none transition focus:border-[#22c55e]"
            />
          </div>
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
          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm text-zinc-300">Confirm Password</label>
            <input
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
            {loading ? 'Creating account…' : 'Create account'}
          </button>
          <p className="text-center text-sm text-zinc-500">
            Already have account?{' '}
            <Link to="/login" className="text-[#22c55e] hover:text-[#16a34a]">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
