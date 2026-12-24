const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export function getSavedToken(): string | null {
  // en el servidor no existe localStorage
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export function saveToken(token: string) {
  localStorage.setItem("token", token);
}

export function removeToken() {
  localStorage.removeItem("token");
}

export async function fetchAPI(input: string, init?: RequestInit) {
  const url = BASE_URL + input;
  const token = getSavedToken();

  const headers = new Headers(init?.headers);
  headers.set("Content-Type", "application/json");
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(url, { ...init, headers });

  if (res.ok) {
    return res.json();
  }

  // cualquier respuesta que no sea 2xx la tiro como error
  const error: any = new Error(`Error ${res.status} en ${input}`);
  error.status = res.status;
  throw error;
}