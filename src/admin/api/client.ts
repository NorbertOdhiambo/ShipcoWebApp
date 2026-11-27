import type { ApiEnvelope, ApiValidationError } from "../types";

export const adminApiConfig = {
  baseUrl: (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, "") ?? "",
  get connected() { return Boolean(this.baseUrl); },
};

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

let csrfPromise: Promise<unknown> | undefined;
export function csrfToken() {
  const value = document.cookie.split("; ").find((cookie) => cookie.startsWith("XSRF-TOKEN="))?.slice(11);
  try { return value ? decodeURIComponent(value) : ""; } catch { return ""; }
}

export async function initialiseCsrf() {
  if (csrfToken()) return;
  if (!csrfPromise) {
    csrfPromise = apiRequest<void>("/sanctum/csrf-cookie").finally(() => { csrfPromise = undefined; });
  }
  await csrfPromise;
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<ApiEnvelope<T>> {
  if (!adminApiConfig.connected) throw new AdminApiError({ status: 503, message: "Authentication service unavailable: the Laravel API is not configured." });
  const method = (options.method ?? "GET").toUpperCase();
  const mutating = !["GET", "HEAD", "OPTIONS"].includes(method);
  if (mutating) {
    await initialiseCsrf();
    if (!csrfToken()) throw new AdminApiError({ status: 419, message: "CSRF protection could not be initialised. Check the frontend/API cookie configuration." });
  }
  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");
  if (typeof options.body === "string") headers.set("Content-Type", "application/json");
  if (mutating && csrfToken()) headers.set("X-XSRF-TOKEN", csrfToken());
  const controller = new AbortController();
  const abort = () => controller.abort();
  options.signal?.addEventListener("abort", abort, { once: true });
  if (options.signal?.aborted) controller.abort();
  const timer = setTimeout(abort, 15000);
  try {
    const response = await fetch(`${adminApiConfig.baseUrl}${path}`, {
      ...options, method, headers, credentials: "include", signal: controller.signal,
    });
    const body = response.status === 204 ? undefined : await response.json().catch(() => undefined);
    if (!response.ok) {
      if (response.status === 401) window.dispatchEvent(new Event("admin:session-expired"));
      const messages: Record<number, string> = {
        401: "Your session is invalid or has expired. Please sign in.",
        403: "You do not have permission to perform this action.",
        404: "This API endpoint is not available yet.",
        419: "Your security session expired. Please retry.",
        422: "Please check the highlighted fields.",
      };
      throw new AdminApiError({
        status: response.status,
        message: messages[response.status] ?? "The service is temporarily unavailable. Please try again.",
        errors: response.status === 422 ? body?.errors : undefined,
      });
    }
    return body && typeof body === "object" && "data" in body ? body : { data: body as T };
  } catch (error) {
    if (error instanceof AdminApiError) throw error;
    throw new AdminApiError({ status: 0, message: controller.signal.aborted ? "The request timed out or was cancelled. Please retry." : "The authentication service could not be reached." });
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener("abort", abort);
  }
}

export const jsonRequest = <T>(path: string, method: "POST" | "PUT" | "PATCH" | "DELETE", data?: unknown) =>
  apiRequest<T>(path, { method, ...(data === undefined ? {} : { body: JSON.stringify(data) }) });
