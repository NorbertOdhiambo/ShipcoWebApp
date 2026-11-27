# Preliminary Laravel / MySQL 8 design

Planning only: no database, SQL or migrations are supplied or operational. Use Eloquent with Laravel Policies/Gates. Choose an RBAC package or equivalent normalized schema before implementing migrations.

| Entity | Initial fields and constraints |
|---|---|
| users | id PK, name, unique normalized email, password hash, status (invited/active/suspended), email_verified_at, phone/job_title optional, remember_token per Laravel, created_at/updated_at, suspended_at/by optional |
| roles | id PK, unique stable identifier/name, display label, description, guard_name; mutable database records |
| permissions | id PK, unique identifier + guard_name, description; extensible per module |
| model_has_roles | role_id FK, model_type/model_id (or user_id FK for a users-only pivot), unique assignment tuple; indexed user lookup |
| role_has_permissions | role_id FK, permission_id FK, unique pair; indexed reverse lookup |
| administrator_invitations | id, normalized email, unique token hash (never raw token), inviter FK, expires_at, accepted_at, revoked_at, accepted_user_id optional, timestamps |
| invitation_roles | invitation_id FK, role_id FK, unique pair; authorized intended assignments |
| password_reset_tokens | Laravel-compatible email index, hashed token, created_at; expiry per Laravel configuration |
| sessions | Laravel-compatible id PK, nullable user_id indexed FK, IP, user_agent, payload, last_activity indexed; sensitive session store with restricted access |
| audit_logs | id, actor_user_id nullable, event/action, target_type/id, redacted changes/metadata, request correlation ID, IP/user_agent as approved, occurred_at indexed UTC |

Role permissions and effective user permissions are computed server-side. Initial seeded role intent: Super Admin, Website Manager, Customer Support, HR Manager, Operations Manager, Auditor / Read-Only. These are not a fixed UI enum. Agree permission taxonomy and whether direct user permissions are required; add model_has_permissions only if approved.

Invitation acceptance must use a transaction, lock invitation, verify token hash and expiry/revocation, prevent reuse and duplicate identity, create/activate user, apply authorized roles, mark accepted, and audit. Hash passwords with Laravel's approved hasher. Rate-limit and use neutral recovery responses.

## Last active Super Admin invariant
Backend service must transactionally lock the relevant role and active assignments before demotion, suspension, deletion or permission changes. Reject any mutation leaving zero active Super Admins, including self-actions, bulk operations and changes to role capabilities. Concurrency tests are mandatory; a frontend disabled button is not sufficient. Use a stable system-role identifier agreed with backend, not only editable display text.

## Integrity, retention and expansion
Use foreign keys, unique constraints, UTC timestamps and explicit cascade/restrict rules. Restrict destructive role deletion while assignments exist; preserve audit identity snapshots rather than cascading audit deletion. Audit critical login/security, invitation, permission, suspension and future content mutations without passwords, cookies, raw tokens or sensitive form bodies. Define append-only write privileges, retention, access policy and lawful personal-data handling.

Future modules should use separate content/version/media, enquiry/quotation, vacancy/application and shipment/event entities with owner/actor references, Policies, lifecycle statuses and audit events. Private CVs and cargo/customer records must not be public media. Session revocation on suspension/password reset and last-admin protection belong exclusively in Laravel.
