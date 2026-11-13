import type { ApiEnvelope, ApiValidationError } from "../types";

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ?? "";

export class AdminApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(error: ApiValidationError) {
    super(error.message);
    this.name = "AdminApiError";
    this.status = error.status;
    this.errors = error.errors;
  }
}

export const adminApiConfig = {
  baseUrl: API_BASE_URL,
  connected: Boolean(API_BASE_URL),
} as const;

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiEnvelope<T>> {
  if (!API_BASE_URL) {
    throw new AdminApiError({
      status: 503,
      message: "The Laravel API base URL has not been configured.",
    });
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const body = (await response.json().catch(() => ({}))) as Partial<ApiEnvelope<T>> &
    Partial<ApiValidationError>;

  if (!response.ok) {
    throw new AdminApiError({
      status: response.status,
      message: body.message ?? "The request could not be completed.",
      errors: body.errors,
    });
  }

  return body as ApiEnvelope<T>;
}
