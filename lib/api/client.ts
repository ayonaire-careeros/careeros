import { API_BASE_URL } from "@/lib/api/base-url";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiClient<T>(
  endpoint: string,
  { body, headers, ...init }: Omit<RequestInit, "body"> & { body?: unknown } = {},
): Promise<T> {
  if (!API_BASE_URL) throw new ApiError(0, "NEXT_PUBLIC_API_BASE_URL is not set");
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    // Session cookie set by the API (HttpOnly)
    credentials: "include",
    ...init,
    headers: {
      Accept: "application/json",
      ...(body !== undefined && { "Content-Type": "application/json" }),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) throw new ApiError(res.status, `Request failed (${res.status})`);
  return (res.status === 204 ? undefined : await res.json()) as T;
}
