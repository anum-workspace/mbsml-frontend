import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
      setUser: (user) =>
        set({
          user,
          isAuthenticated: Boolean(user),
        }),

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          // Call API – replace with real authService
          const { login } = await import('../services/authService');
          const result = await login(email, password);
          const user = result.user || result;
          set({ user, isAuthenticated: true, isLoading: false });
          return user;
        } catch (error) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },

      register: async (name, email, password) => {
        set({ isLoading: true, error: null });
        try {
          const { register } = await import('../services/authService');
          const result = await register(name, email, password);
          set({ isLoading: false });
          return result;
        } catch (error) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        set({ isLoading: true });
        try {
          const { logout } = await import('../services/authService');
          await logout();
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          set({ user: null, isAuthenticated: false, isLoading: false });
        }
      },

      verifyEmail: async (token) => {
        set({ isLoading: true, error: null });
        try {
          const { verifyEmail } = await import('../services/authService');
          await verifyEmail(token);
          set({ isLoading: false });
          return true;
        } catch (error) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },

      forgotPassword: async (email) => {
        set({ isLoading: true, error: null });
        try {
          const { forgotPassword } = await import('../services/authService');
          await forgotPassword(email);
          set({ isLoading: false });
        } catch (error) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },

      resetPassword: async (token, password) => {
        set({ isLoading: true, error: null });
        try {
          const { resetPassword } = await import('../services/authService');
          await resetPassword(token, password);
          set({ isLoading: false });
        } catch (error) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },
    }),
    {
      name: 'auth-storage', // persists in localStorage
      getStorage: () => localStorage,
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    },
  ),
);

export default useAuthStore;
