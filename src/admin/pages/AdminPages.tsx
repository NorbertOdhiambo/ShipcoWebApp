import { demoMode } from "../auth/state";
import { FormEvent, useState } from "react";
import { demoNotifications, hasPermission } from "../demoData";
import type { AdminUser } from "../types";
import { AdminIcon } from "../components/AdminIcon";
import { AdminLink } from "../components/AdminShell";

export function AccountSecurity() {
  const [twoFactor, setTwoFactor] = useState(false);
  const [message, setMessage] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Password changes require the Laravel security API. No password was changed.");
  }
  return (
    <div className="admin-page-stack">
      <section className="admin-page-header">
        <div>
          <span className="admin-kicker">ACCOUNT</span>
          <h2>Account security</h2>
          <p>
            Prepare password, verification and session controls for the future Laravel
            authentication service.
          </p>
        </div>
        <span className="admin-status-tag">Frontend foundation</span>
      </section>
      <div className="admin-security-grid">
        <section className="admin-panel admin-security-card" id="password">
          <div className="admin-panel-heading">
            <div>
              <span>PASSWORD</span>
              <h2>Change password</h2>
            </div>
            <AdminIcon name="lock" />
          </div>
          <form onSubmit={submit}>
            <label>
              Current password
              <input required type="password" autoComplete="current-password" />
            </label>
            <label>
              New password
              <input required type="password" minLength={12} autoComplete="new-password" />
            </label>
            <label>
              Confirm new password
              <input required type="password" minLength={12} autoComplete="new-password" />
            </label>
            {message && <div className="admin-inline-notice">{message}</div>}
            <button className="admin-primary-button">
              Validate change <AdminIcon name="arrow" />
            </button>
          </form>
        </section>
        <div className="admin-page-stack">
          <section className="admin-panel admin-security-card">
            <div className="admin-panel-heading">
              <div>
                <span>TWO-FACTOR AUTHENTICATION</span>
                <h2>Email verification</h2>
              </div>
              <AdminIcon name="shield" />
            </div>
            <p>
              When connected, one-time verification codes will be delivered through Laravel Mail.
              Toggling this preview does not activate security protection.
            </p>
            <label className="admin-switch-row">
              <div>
                <strong>Require email verification</strong>
                <small>Optional administrator setting</small>
              </div>
              <input
                type="checkbox"
                checked={twoFactor}
                onChange={(event) => setTwoFactor(event.target.checked)}
              />
              <span aria-hidden="true" />
            </label>
            <div className="admin-inline-notice">
              {twoFactor
                ? "Demonstration preference: enabled."
                : "Demonstration preference: disabled."}{" "}
              Not saved.
            </div>
          </section>
          <section className="admin-panel admin-security-card">
            <div className="admin-panel-heading">
              <div>
                <span>ACTIVE SESSIONS</span>
                <h2>Session overview</h2>
              </div>
            </div>
            <div className="admin-session-placeholder">
              <span>
                <AdminIcon name="history" />
              </span>
              <div>
                <strong>No backend session data</strong>
                <p>
                  Laravel Sanctum will provide device, location, last-active and revocation
                  controls.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export function NotificationsPage({ user }: { user: AdminUser }) {
  const [items, setItems] = useState(demoMode ? demoNotifications : []);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const permitted = items.filter((item) => hasPermission(user, item.permission));
  const visible = permitted.filter((item) => filter === "all" || !item.read);
  return (
    <div className="admin-page-stack">
      <section className="admin-page-header">
        <div>
          <span className="admin-kicker">WORKSPACE UPDATES</span>
          <h2>Notifications</h2>
          <p>
            Structured demonstration records for future permission-filtered Laravel notifications.
          </p>
        </div>
        <button
          className="admin-secondary-button"
          onClick={() => setItems((current) => current.map((item) => ({ ...item, read: true })))}
        >
          Mark all as read
        </button>
      </section>
      <section className="admin-panel">
        <div className="admin-notification-toolbar">
          <div>
            <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>
              All
            </button>
            <button
              className={filter === "unread" ? "active" : ""}
              onClick={() => setFilter("unread")}
            >
              Unread
            </button>
          </div>
          <span>{permitted.filter((item) => !item.read).length} unread</span>
        </div>
        <div className="admin-notification-page-list">
          {visible.map((item) => (
            <article className={item.read ? "" : "unread"} key={item.id}>
              <span className="notification-category">
                <AdminIcon
                  name={
                    item.category === "security"
                      ? "shield"
                      : item.category === "cargo"
                        ? "route"
                        : "bell"
                  }
                />
              </span>
              <div>
                <small>{item.category.toUpperCase()}</small>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
              <div>
                <time>{item.timestamp}</time>
                {!item.read && (
                  <button
                    onClick={() =>
                      setItems((current) =>
                        current.map((entry) =>
                          entry.id === item.id ? { ...entry, read: true } : entry,
                        ),
                      )
                    }
                  >
                    Mark read
                  </button>
                )}
              </div>
            </article>
          ))}
          {visible.length === 0 && (
            <div className="admin-empty-state">
              <AdminIcon name="bell" />
              <h3>No unread notifications</h3>
              <p>New authorised notifications will appear here after backend integration.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function ProfilePage({ user }: { user: AdminUser }) {
  return (
    <div className="admin-page-stack">
      <section className="admin-page-header">
        <div>
          <span className="admin-kicker">ACCOUNT</span>
          <h2>My profile</h2>
          <p>Administrator identity will be loaded from the authenticated Laravel user resource.</p>
        </div>
      </section>
      <section className="admin-panel admin-profile-page">
        <div className="profile-avatar-large">{user.initials}</div>
        <div>
          <span>{demoMode ? "DEMONSTRATION ADMINISTRATOR" : "AUTHENTICATED ADMINISTRATOR"}</span>
          <h2>{user.displayName}</h2>
          <p>{user.email}</p>
          <strong>{user.role.name}</strong>
        </div>
        <div className="profile-api-note">
          <AdminIcon name="shield" />
          <p>
            Profile editing, email verification and identity updates are deferred until secure
            backend integration.
          </p>
        </div>
      </section>
    </div>
  );
}

const moduleDetails: Record<string, { title: string; category: string; description: string }> = {
  website: {
    title: "Website management",
    category: "CONTENT",
    description: "Page, service, FAQ and media workflows will be implemented in a later stage.",
  },
  enquiries: {
    title: "Enquiries & quotations",
    category: "CUSTOMER OPERATIONS",
    description:
      "Assignment, response, status and quotation workflows will be integrated with Laravel later.",
  },
  recruitment: {
    title: "Recruitment",
    category: "PEOPLE",
    description: "Vacancy, application and secure CV workflows are intentionally deferred.",
  },
  cargo: {
    title: "Cargo operations",
    category: "OPERATIONS",
    description:
      "Tracking records and shipment event management require separate backend specifications.",
  },
  administration: {
    title: "Administration",
    category: "ACCESS CONTROL",
    description: "Administrator and RBAC management will be authoritative in Laravel and MySQL.",
  },
  audit: {
    title: "Activity & audit logs",
    category: "GOVERNANCE",
    description:
      "Immutable audit records will be supplied by Laravel after backend implementation.",
  },
  settings: {
    title: "Website settings",
    category: "CONFIGURATION",
    description:
      "Configuration persistence and validation will be implemented through the Laravel API.",
  },
};

export function ModulePlaceholder({ path }: { path: string }) {
  const key = Object.keys(moduleDetails).find((item) => path.includes(`/${item}`)) ?? "website";
  const module = moduleDetails[key];
  const leaf = path.split("/").filter(Boolean).pop()?.replace(/-/g, " ") ?? module.title;
  return (
    <div className="admin-page-stack">
      <section className="admin-page-header">
        <div>
          <span className="admin-kicker">{module.category}</span>
          <h2>
            {leaf === key ? module.title : leaf.replace(/\b\w/g, (letter) => letter.toUpperCase())}
          </h2>
          <p>{module.description}</p>
        </div>
        <span className="admin-status-tag future">Future module</span>
      </section>
      <section className="admin-panel admin-module-placeholder">
        <span>
          <AdminIcon name="layers" />
        </span>
        <div>
          <small>STAGE 1 FOUNDATION</small>
          <h2>Navigation established. Workflow intentionally deferred.</h2>
          <p>
            This destination is included so the administration information architecture is complete.
            It does not create, change or persist business records.
          </p>
        </div>
        <div className="module-readiness">
          <article>
            <strong>Presentation</strong>
            <span>Route and navigation ready</span>
          </article>
          <article>
            <strong>API contract</strong>
            <span>To be defined with Laravel</span>
          </article>
          <article>
            <strong>Authorization</strong>
            <span>Backend policy required</span>
          </article>
        </div>
        <AdminLink to="/admin" className="admin-secondary-button">
          Return to dashboard <AdminIcon name="arrow" />
        </AdminLink>
      </section>
    </div>
  );
}
