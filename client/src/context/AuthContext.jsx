import { createContext, useContext, useEffect, useState } from 'react';
import * as authApi from '../api/auth.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authApi
      .fetchCurrentUser()
      .then(setUser)
      .catch(() => {}) // The public site still works when the session can't be checked.
      .finally(() => setLoading(false));
  }, []);

  const value = {
    user,
    loading,
    isAdmin: user?.role === 'admin',
    login: async (credentials) => setUser(await authApi.login(credentials)),
    register: async (details) => setUser(await authApi.register(details)),
    logout: async () => {
      await authApi.logout();
      setUser(null);
    },
    completeGuide: async (slug) => setUser(await authApi.completeGuide(slug)),
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth() {
  return useContext(AuthContext);
}
