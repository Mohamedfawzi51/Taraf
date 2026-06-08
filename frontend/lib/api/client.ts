const TOKEN_KEY = "taraf_auth_token";

export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("taraf_session_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("taraf_session_id", id);
  }
  return id;
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAuthToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export class ApiClientError extends Error {
  code: string;
  status: number;

  constructor(code: string, message: string, status: number) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit & { auth?: boolean }
): Promise<T> {
  const headers = new Headers(init?.headers);

  if (!headers.has("Content-Type") && init?.body) {
    headers.set("Content-Type", "application/json");
  }

  headers.set("X-Session-Id", getSessionId());

  const token = getAuthToken();
  if (token && init?.auth !== false) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(path, { ...init, headers });
  const json = await res.json();

  if (!res.ok) {
    const err = json as { error?: { code: string; message: string } };
    throw new ApiClientError(
      err.error?.code ?? "UNKNOWN",
      err.error?.message ?? "حدث خطأ",
      res.status
    );
  }

  return json as T;
}

export function unwrapData<T>(response: { data: T }) {
  return response.data;
}
