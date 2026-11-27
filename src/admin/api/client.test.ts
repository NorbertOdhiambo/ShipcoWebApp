import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { adminApiConfig, apiRequest, csrfToken } from "./client";

beforeEach(() => {
  adminApiConfig.baseUrl = "https://api.example.test";
  vi.stubGlobal("document", { cookie: "XSRF-TOKEN=abc%3D" });
  vi.stubGlobal("window", { dispatchEvent: vi.fn() });
});
afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });
describe("Laravel request client", () => {
  it("decodes CSRF and sends credentials without a FormData content type", async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetcher);
    expect(csrfToken()).toBe("abc=");
    expect(await apiRequest("/upload", { method: "POST", body: new FormData() })).toEqual({ data: undefined });
    const options = fetcher.mock.calls[0][1];
    expect(options.credentials).toBe("include");
    expect(options.headers.get("X-XSRF-TOKEN")).toBe("abc=");
    expect(options.headers.has("Content-Type")).toBe(false);
  });
  it.each([401, 403, 404, 419, 422, 500])("normalizes HTTP %s", async (status) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ message: "private detail", errors: { email: ["Invalid email"] } }), { status })));
    await expect(apiRequest("/api/user")).rejects.toMatchObject({ status });
    if (status === 401) expect(window.dispatchEvent).toHaveBeenCalled();
  });
  it("normalizes network failures", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("secret connection detail")));
    await expect(apiRequest("/api/user")).rejects.toMatchObject({ status: 0, message: "The authentication service could not be reached." });
  });
  it("keeps validation field errors without exposing server messages", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ message: "private detail", errors: { email: ["Invalid email"] } }), { status: 422 })));
    await expect(apiRequest("/login")).rejects.toMatchObject({ status: 422, message: "Please check the highlighted fields.", errors: { email: ["Invalid email"] } });
  });
  it("times out requests", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", vi.fn().mockImplementation((_url, options) => new Promise((_resolve, reject) => options.signal.addEventListener("abort", () => reject(new Error("aborted"))))));
    const result = expect(apiRequest("/api/user")).rejects.toMatchObject({ status: 0, message: "The request timed out or was cancelled. Please retry." });
    await vi.advanceTimersByTimeAsync(15000);
    await result;
  });
  it("fails safely without configuration", async () => {
    adminApiConfig.baseUrl = "";
    await expect(apiRequest("/api/user")).rejects.toMatchObject({ status: 503 });
  });
  it("initialises CSRF once for concurrent mutations", async () => {
    document.cookie = "";
    const fetcher = vi.fn().mockImplementation(async (url: string) => {
      if (url.endsWith("csrf-cookie")) document.cookie = "XSRF-TOKEN=ready";
      return new Response(null, { status: 204 });
    });
    vi.stubGlobal("fetch", fetcher);
    await Promise.all([apiRequest("/login", { method: "POST" }), apiRequest("/logout", { method: "POST" })]);
    expect(fetcher.mock.calls.filter(([url]) => url.endsWith("csrf-cookie"))).toHaveLength(1);
  });
});
