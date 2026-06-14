const API_URL = process.env.EXPO_PUBLIC_API_URL;

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  role: "namazi";
};

export type AuthUser = {
  created_at?: string;
  id?: string | number;
  name?: string;
  email?: string;
  role?: string;
  updated_at?: string;
};

export type AuthSession = {
  token: string;
  user: AuthUser;
};

type ApiEnvelope = {
  accessToken?: string;
  authToken?: string;
  data?: ApiEnvelope;
  error?: string;
  message?: string;
  token?: string;
  user?: AuthUser;
};

export async function loginRequest(payload: LoginPayload) {
  return authRequest("/login", payload);
}

export async function registerRequest(payload: RegisterPayload) {
  return authRequest("/register", payload);
}

async function authRequest(path: string, payload: LoginPayload | RegisterPayload) {
  let response: Response;

  try {
    response = await fetch(getApiUrl(path), {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new Error(getNetworkErrorMessage(error));
  }

  const body = await readJson(response);

  if (!response.ok) {
    throw new Error(getApiError(body) || "Authentication failed.");
  }

  return normalizeAuthSession(body, payload.email);
}

function getApiUrl(path: string) {
  if (!API_URL) {
    throw new Error("Set EXPO_PUBLIC_API_URL in your .env file.");
  }

  return `${API_URL.replace(/\/$/, "")}${path}`;
}

async function readJson(response: Response): Promise<ApiEnvelope> {
  const text = await response.text();

  if (!text) {
    return {};
  }

  try {
    return JSON.parse(text) as ApiEnvelope;
  } catch {
    throw new Error("Server returned an invalid JSON response.");
  }
}

function normalizeAuthSession(body: ApiEnvelope, fallbackEmail: string): AuthSession {
  const data = body.data ?? body;
  const token = data.token ?? data.accessToken ?? data.authToken;

  if (!token) {
    throw new Error("Server response did not include an auth token.");
  }

  return {
    token,
    user: normalizeUser(data.user, fallbackEmail),
  };
}

function getApiError(body: ApiEnvelope) {
  return body.message ?? body.error ?? body.data?.message ?? body.data?.error;
}

function normalizeUser(user: AuthUser | undefined, fallbackEmail: string): AuthUser {
  return {
    created_at: user?.created_at,
    email: user?.email ?? fallbackEmail,
    id: user?.id,
    name: user?.name,
    role: user?.role,
    updated_at: user?.updated_at,
  };
}

function getNetworkErrorMessage(error: unknown) {
  if (error instanceof Error && error.message) {
    return `${error.message}`
  }

  return ;
}
