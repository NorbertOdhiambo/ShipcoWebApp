# Frontend / Laravel integration

## Current boundary
React 19, Vite 8, TypeScript and Tailwind 4 remain unchanged. Public routes use the existing history navigation. Admin remains lazy-loaded at the route boundary. No backend, database, email or real authentication has been created by this stage.

`AuthProvider` holds identity only in memory. States: initialising, loading, authenticated, unauthenticated, unavailable, error, and an explicitly separate demo state. ProtectedAdminRoute never renders protected children while unresolved. A 401 discards identity and redirects with a validated internal destination. Reloading checks `/api/user` again. Logout calls the server; failures are not represented as successful server logout.

Set `VITE_ADMIN_DEMO_MODE=true` only intentionally for frontend previews. Default is false, including production. Demonstration identities are never assigned authenticated status. Production release checks must ensure false; Vite values are embedded at build time. Rebuild after environment changes.

`VITE_API_BASE_URL` is the Laravel origin, including any agreed deployment prefix but excluding `/api`; empty means unavailable, not same-origin fallback. No secret belongs in any VITE variable. See `.env.example`. A configured URL is not evidence of a working backend.

## Client
`src/admin/api/client.ts` normalizes raw/enveloped JSON and 204 responses, uses credentials, Accept JSON, JSON content type only for string JSON bodies, and leaves multipart boundaries to the browser. Standard RequestInit supports GET/POST/PUT/PATCH/DELETE, signals and FormData. Concurrent CSRF initialisation is deduplicated; decoded cookie headers are added to mutations. There is no mutation replay. Timeouts/network errors are safe; 422 retains field errors; 401 broadcasts session expiration.

`api/auth.ts` defines root auth and proposed invitation services and converts backend identity into the preserved UI model. Backend effective permissions control navigation; real dashboard operational data is intentionally not replaced with demo records. Operational modules still require APIs. Security password/2FA/session controls remain labeled interface previews.

## Laravel setup still required
- Sanctum stateful SPA middleware, web session login/logout, session rotation, password hashing and account-status checks.
- Configure stateful frontend hosts (ports in local development), allowed CORS origins exactly, credentials true, allowed X-XSRF-TOKEN and JSON headers; never wildcard credentialed origins.
- Use HTTPS in production, secure HttpOnly session cookies, appropriate SameSite policy and shared parent session domain for frontend/API subdomains. The XSRF cookie must be readable from the frontend host; cross-site unrelated domains are not an assumed supported Sanctum setup.
- Configure session lifetime, trusted proxies, APP_URL, frontend reset/invitation link origins, mail transport, queues if needed, and safe logging.
- Local development should use compatible same-site hosts or HTTPS development domains. Do not mix localhost and 127.0.0.1 and expect cookies to work.
- Enforce Policies/Gates/middleware on every protected resource, including uploads and downloads. Never trust submitted roles, user IDs or frontend permission checks.

## Hosting and SPA refresh
Vite's existing dev server supplies history fallback. cPanel production Apache must serve existing assets normally, exclude Laravel/API/auth routes from frontend fallback, and rewrite remaining frontend paths (including `/admin/profile`) to `index.html`. Host Laravel separately or route its prefixes before SPA rewrites. Verify DocumentRoot and deployment base before release. Do not rewrite `/api/*`, `/sanctum/*`, `/login`, `/logout`, `/forgot-password` or `/reset-password` to SPA HTML on the API host.

## Verification
Run `pnpm verify` (typecheck, Vitest, Vite build). Unit tests cover protected-state predicates, redirect safety, user mapping and request errors/CSRF. Browser checks still required: desktop/tablet/mobile layout, back/forward, refresh on nested admin URLs, focus, login/expiry/logout, 422/403/419, network failure, disabled demo mode, multiple roles and cookie behavior against real Laravel. No production or real Sanctum verification is possible before backend deployment. The completion report records only checks actually run.

Public forms remain preview-only and transmit/store nothing. Typed serializers establish stable payloads; future backend adapters should map 422 errors into the SubmissionState error branch, and only render accepted success after a backend response. Career CV handling is intentionally unavailable.
