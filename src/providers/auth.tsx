import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import {
  AuthSession,
  LoginPayload,
  RegisterPayload,
  loginRequest,
  registerRequest,
} from "@/lib/api";

type AuthContextValue = {
  isAuthenticated: boolean;
  session: AuthSession | null;
  token: string | null;
  userName: string;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<AuthSession | null>(null);

  const login = useCallback(async (payload: LoginPayload) => {
    const nextSession = await loginRequest(payload);
    setSession(nextSession);
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const nextSession = await registerRequest(payload);
    setSession(nextSession);
  }, []);

  const logout = useCallback(() => {
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(session?.token),
      session,
      token: session?.token ?? null,
      userName:
        session?.user.name ??
        session?.user.email ??
        "Masjid admin",
      login,
      register,
      logout,
    }),
    [login, logout, register, session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
