# Shipco initial API contract — frontend requirements, not a live backend

Laravel/PHP, Eloquent, MySQL 8 and Sanctum cookie-based SPA authentication remain to be implemented. No endpoint below is claimed operational. Root authentication endpoints are required by the frontend. Invitation endpoints are proposed and require backend agreement.

## Authentication lifecycle
1. GET `/api/user` with browser credentials on admin mount. A 401 means unauthenticated; hide protected content and redirect to login preserving the internal destination.
2. Before mutations, GET `/sanctum/csrf-cookie` with credentials if no readable XSRF cookie exists. Laravel must issue the session cookie and URL-encoded `XSRF-TOKEN` cookie.
3. POST `/login` JSON `{email,password,remember}` with decoded `X-XSRF-TOKEN`. Laravel rotates the session; frontend then verifies GET `/api/user`. No bearer tokens or local token persistence.
4. POST `/logout`, then discard frontend identity. Any protected API 401 clears identity. A 419 requires retry/security-session renewal, never automatic replay of a mutation.

| Method | Path | Request / response |
|---|---|---|
| GET | /sanctum/csrf-cookie | 204 and cookies |
| POST | /login | email, password, remember; 204 or JSON |
| POST | /logout | 204 |
| GET | /api/user | Administrator below, directly or under data |
| POST | /forgot-password | email; accepted 200/204, neutral confirmation |
| POST | /reset-password | email, token, password, password_confirmation; 200/204 |
| GET | /api/admin/invitations/validate?token=… | proposed; `{data:{email}}` |
| POST | /api/admin/invitations/accept | proposed; token, password, password_confirmation; 200/204 |

Invitation links carry an opaque expiring token; Laravel validates validity, intended recipient, single use and account activation atomically. There is no public registration. Do not log invitation URLs. Rate-limit all authentication and invitation endpoints. Reset service is typed; a password-reset completion screen is not yet supplied.

## Identity and RBAC
```ts
type Role = { id: string; name: string; description: string; permissions: string[] };
type Administrator = {
  id: string | number; name: string; email: string;
  status: "active" | "invited" | "suspended";
  roles: Role[];
  permissions: string[]; // effective permissions computed by Laravel
  profile?: { phone?: string; job_title?: string };
};
```
Permission identifiers are extensible strings (for example `website.manage`); roles are not frontend enums. Effective user permissions are authoritative for presentation; Laravel Policies, Gates and middleware must enforce every request. No implicit frontend Super Admin bypass. Suspended or invited users must not receive an authenticated active-user resource.

## Response conventions
Resource success: `{data: T, message?: string, meta?: object}`; raw `/api/user` is also supported. Empty mutation success: 204. Validation: HTTP 422 `{message: string, errors: {field: string[]}}`. Do not put secrets, SQL, stack traces or infrastructure details in responses.

401: session invalid; 403: insufficient authorization (do not log out); 404: unavailable endpoint/resource; 419: CSRF expired; 429: rate limited; 5xx: temporary service failure. Client network/timeout failures use status 0 and safe messages. Client uses a 15-second timeout. Validation errors must be safe for display.

Proposed paginated collections: `{data:T[],meta:{current_page,per_page,total,last_page},links:{first,last,prev,next}}`. Dates are `YYYY-MM-DD`; timestamps are ISO 8601 UTC; localize only for presentation. Recommend `/api/v1` for future business modules; keep Sanctum/auth root routes stable and agree versioning before changing the current `/api/user` requirement.

## Public forms (not connected)
See `src/api/publicForms.ts` for contact, quote and future career payloads and submission-state union. Contact/quote names match controls. Current acknowledgement is preview-only, not production privacy consent. Agree production consent wording, endpoints, anti-spam/rate limits, retention and email handling before enabling transmission. Career applications remain disabled; secure file validation, private storage and authorized downloads must be approved first.
