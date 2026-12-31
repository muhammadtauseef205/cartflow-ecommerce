import type { Product } from "@/data/products";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "https://cartflow-api-jet.vercel.app"
).replace(/\/$/, "");

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "CUSTOMER" | "ADMIN";
  createdAt: string;
}

export interface ApiOrderItem {
  id: string;
  productId: string;
  productName: string;
  variantName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface ApiOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  shippingCity: string;
  shippingAddress: string;
  status: string;
  promoCode: string | null;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  createdAt: string;
  items: ApiOrderItem[];
}

export interface ApiCartResponse {
  items: Array<{
    id: string;
    productId: string;
    name: string;
    variantName: string;
    unitPrice: number;
    quantity: number;
    inStock: boolean;
    lineTotal: number;
  }>;
  itemCount: number;
}

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly fieldErrors?: Record<string, string[]>;

  constructor(
    message: string,
    status: number,
    code = "API_ERROR",
    fieldErrors?: Record<string, string[]>,
  ) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  error?: {
    code?: string;
    message?: string;
    details?: Record<string, string[]>;
  };
}

async function apiRequest<T>(
  path: string,
  options: RequestInit & { token?: string | null } = {},
): Promise<T> {
  const { token, headers, ...rest } = options;

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...rest,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
    });
  } catch {
    throw new ApiClientError(
      "Unable to reach the server right now. Please check your connection and try again.",
      0,
      "NETWORK_ERROR",
    );
  }

  const payload = (await response.json().catch(() => null)) as
    | ApiEnvelope<T>
    | null;

  if (!response.ok || !payload?.success || payload.data === undefined) {
    throw new ApiClientError(
      payload?.error?.message || `Request failed (${response.status})`,
      response.status,
      payload?.error?.code || "API_ERROR",
      payload?.error?.details,
    );
  }

  return payload.data;
}

export async function fetchProductsFromApi(): Promise<Product[]> {
  const data = await apiRequest<{ items: Product[] }>(
    "/api/v1/products?limit=24",
  );
  return data.items;
}

export async function loginUser(input: { email: string; password: string }) {
  return apiRequest<{ user: AuthUser; accessToken: string }>(
    "/api/v1/auth/login",
    {
      method: "POST",
      body: JSON.stringify(input),
    },
  );
}

export async function registerUser(input: {
  name: string;
  email: string;
  password: string;
}) {
  return apiRequest<{ user: AuthUser; accessToken: string }>(
    "/api/v1/auth/register",
    {
      method: "POST",
      body: JSON.stringify(input),
    },
  );
}

export async function refreshSession() {
  return apiRequest<{ user: AuthUser; accessToken: string }>(
    "/api/v1/auth/refresh",
    {
      method: "POST",
    },
  );
}

export async function logoutUser() {
  return apiRequest<{ loggedOut: boolean }>("/api/v1/auth/logout", {
    method: "POST",
  });
}

export async function fetchServerCart(token: string) {
  return apiRequest<ApiCartResponse>("/api/v1/cart", { token });
}

export async function upsertServerCartItem(
  token: string,
  input: { productId: string; variantName: string; quantity: number },
) {
  return apiRequest<ApiCartResponse>("/api/v1/cart/items", {
    method: "PUT",
    token,
    body: JSON.stringify(input),
  });
}

export async function clearServerCart(token: string) {
  return apiRequest<ApiCartResponse>("/api/v1/cart", {
    method: "DELETE",
    token,
  });
}

export async function createOrderApi(
  input: {
    customerName: string;
    customerEmail: string;
    shippingCity: string;
    shippingAddress: string;
    promoCode?: string;
    items: Array<{ productId: string; variantName: string; quantity: number }>;
  },
  token?: string | null,
) {
  return apiRequest<ApiOrder>("/api/v1/orders", {
    method: "POST",
    token,
    body: JSON.stringify(input),
  });
}

export async function fetchMyOrdersApi(token: string) {
  return apiRequest<{ items: ApiOrder[] }>("/api/v1/orders?limit=20", {
    token,
  });
}
