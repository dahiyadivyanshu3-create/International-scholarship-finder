import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { TOKEN_KEY } from "../api/http";
import { getMe } from "../api/auth";

const AuthContext = createContext(null);

function readToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Token hai to pehle server se verify hoga, tab tak loading
  const [loading, setLoading] = useState(() => Boolean(readToken()));

  const clear = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  // App khulte hi: token ho to /auth/me se pata karo ki wo abhi bhi sahi hai
  useEffect(() => {
    try {
      localStorage.removeItem("user"); // purane nakli login ka data hatao
    } catch {
      /* ignore */
    }
    if (!readToken()) return;

    let cancelled = false;
    getMe()
      .then((u) => {
        if (!cancelled) setUser(u);
      })
      .catch(() => {
        /* 401 par http.js "auth:expired" bhejta hai, server band ho to token rehne do */
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Token expire hone par automatic logout
  useEffect(() => {
    window.addEventListener("auth:expired", clear);
    return () => window.removeEventListener("auth:expired", clear);
  }, [clear]);

  const login = (token, userData) => {
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch {
      /* ignore */
    }
    setUser(userData);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout: clear }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);