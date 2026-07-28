import { createContext, useContext, useEffect, useState } from 'react';
import { getCurrentUser } from '../api/services';
import { setAccessToken, getAccessToken, clearAccessToken } from '../api/axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const setAuth = (userData, token) => {
    setUser(userData);
    if (token) setAccessToken(token);
    else clearAccessToken();
  };

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    getCurrentUser()
      .then((res) => setUser(res.data?.data))
      .catch(() => { setUser(null); clearAccessToken(); })
      .finally(() => setLoading(false));
  }, []);

  const value = { user, setUser: setAuth, loading };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
