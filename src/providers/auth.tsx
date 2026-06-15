import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import * as SecureStore from "expo-secure-store";

import {
  AuthSession,
  LoginPayload,
  RegisterPayload,
  loginRequest,
  registerRequest,
} from "@/lib/api";

type AuthContextValue = {
  isAuthenticated: boolean;
  isLoading: boolean;
  session: AuthSession | null;
  token: string | null;
  userName: string;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);
const SESSION_STORAGE_KEY = "mymasjid.auth.session";

export function AuthProvider({ children }: PropsWithChildren) {
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      try {
        const storedSession = await getStoredSession();

        if (isMounted) {
          setSession(storedSession);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const nextSession = await loginRequest(payload);
    await storeSession(nextSession);
    setSession(nextSession);
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const nextSession = await registerRequest(payload);
    await storeSession(nextSession);
    setSession(nextSession);
  }, []);

  const logout = useCallback(async () => {
    await deleteStoredSession();
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(session?.token),
      isLoading,
      session,
      token: session?.token ?? null,
      userName:
        session?.user.name ??
        session?.user.email ??
        "Masjid imam",
      login,
      register,
      logout,
    }),
    [isLoading, login, logout, register, session],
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

async function getStoredSession() {
  const storedValue = await getStoredValue(SESSION_STORAGE_KEY);

  if (!storedValue) {
    return null;
  }

  try {
    const parsedSession = JSON.parse(storedValue) as AuthSession;

    if (!parsedSession.token) {
      return null;
    }

    return parsedSession;
  } catch {
    await deleteStoredSession();
    return null;
  }
}

async function storeSession(session: AuthSession) {
  const value = JSON.stringify(session);

  if (await isSecureStoreAvailable()) {
    await SecureStore.setItemAsync(SESSION_STORAGE_KEY, value);
    return;
  }

  if (isLocalStorageAvailable()) {
    localStorage.setItem(SESSION_STORAGE_KEY, value);
  }
}

async function deleteStoredSession() {
  if (await isSecureStoreAvailable()) {
    await SecureStore.deleteItemAsync(SESSION_STORAGE_KEY);
    return;
  }

  if (isLocalStorageAvailable()) {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }
}

async function getStoredValue(key: string) {
  if (await isSecureStoreAvailable()) {
    return SecureStore.getItemAsync(key);
  }

  if (isLocalStorageAvailable()) {
    return localStorage.getItem(key);
  }

  return null;
}

async function isSecureStoreAvailable() {
  try {
    return await SecureStore.isAvailableAsync();
  } catch {
    return false;
  }
}

function isLocalStorageAvailable() {
  return typeof localStorage !== "undefined";
}
