import { create } from 'zustand';
import { fetchCurrentUser } from '../api/authApi';

interface User {
  id: string;
  name: string;
  email: string;
  tenantId: string;
  role: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  setUser: (user: User) => void;
  initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: localStorage.getItem('rootcrush_token'),
  user: JSON.parse(localStorage.getItem('rootcrush_user') || 'null'),
  isAuthenticated: Boolean(localStorage.getItem('rootcrush_token')),
  isLoading: true,
  login: (token, user) => {
    localStorage.setItem('rootcrush_token', token);
    localStorage.setItem('rootcrush_user', JSON.stringify(user));
    set({ token, user, isAuthenticated: true, isLoading: false });
  },
  logout: () => {
    localStorage.removeItem('rootcrush_token');
    localStorage.removeItem('rootcrush_user');
    set({ token: null, user: null, isAuthenticated: false, isLoading: false });
  },
  setUser: (user) => {
    localStorage.setItem('rootcrush_user', JSON.stringify(user));
    set({ user });
  },
  initializeAuth: async () => {
    const token = localStorage.getItem('rootcrush_token');
    if (!token) {
      set({ isLoading: false });
      return;
    }

    try {
      const response = await fetchCurrentUser();
      if (response.success) {
        set({
          user: response.data.user,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        localStorage.removeItem('rootcrush_token');
        localStorage.removeItem('rootcrush_user');
        set({ token: null, user: null, isAuthenticated: false, isLoading: false });
      }
    } catch (error) {
      localStorage.removeItem('rootcrush_token');
      localStorage.removeItem('rootcrush_user');
      set({ token: null, user: null, isAuthenticated: false, isLoading: false });
    }
  },
}));
