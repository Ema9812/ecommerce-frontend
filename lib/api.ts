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

// Le pide al backend que mande el código por mail
export async function sendCode(email: string) {
  return fetchAPI("/auth", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

// Cambia el código por un token y lo guarda
export async function getToken(email: string, code: string) {
  const data = await fetchAPI("/auth/token", {
    method: "POST",
    body: JSON.stringify({ email, code: Number(code) }),
  });
  saveToken(data.token);
}

export async function updateMe(data: {
  name: string;
  address: string;
  phone: string;
}) {
  return fetchAPI("/me", {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

// Crea la orden y devuelve el link de pago de Mercado Pago
export async function createOrder(productId: string): Promise<{ url: string }> {
  return fetchAPI(`/order?productId=${encodeURIComponent(productId)}`, {
    method: "POST",
  });
}