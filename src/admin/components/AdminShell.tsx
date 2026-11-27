import { demoMode } from "../auth/state";
import { useAuth } from "../auth/AuthProvider";
import { ReactNode, useMemo, useState } from "react";
import { adminNavigation, demoNotifications, hasPermission } from "../demoData";
import type { AdminNotification, AdminUser } from "../types";
import { AdminIcon } from "./AdminIcon";

export function adminNavigate(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  const hash = path.includes("#") ? path.split("#")[1] : "";
  if (hash) {
    window.setTimeout(
      () => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }),
      20,
    );
  } else {
    window.scrollTo({ top: 0 });
  }
}

export function AdminLink({
  to,
  className = "",
  children,
  onClick,
}: {
  to: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <a
      href={to}
      className={className}
      onClick={(event) => {
        if (!event.metaKey && !event.ctrlKey) {
          event.preventDefault();
          adminNavigate(to);
          onClick?.();
        }
      }}
    >
      {children}
    </a>
  );
}

const routeNames: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/notifications": "Notifications",
  "/admin/profile": "My Profile",
  "/admin/account-security": "Account Security",
};

export function AdminShell({
  path,
  user,
  children,
}: {
  path: string;
  user: AdminUser;
  children: ReactNode;
}) {
  const auth = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string[]>(() =>
    adminNavigation
      .filter((item) => item.children?.some((child) => path.startsWith(child.path)))
      .map((item) => item.path),
  );
  const [notifications, setNotifications] = useState<AdminNotification[]>(demoMode ? demoNotifications : []);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const visibleNotifications = useMemo(
    () => notifications.filter((item) => hasPermission(user, item.permission)),
    [notifications, user],
  );
  const unread = visibleNotifications.filter((item) => !item.read).length;
  const title =
    routeNames[path] ??
    adminNavigation
      .flatMap((item) => [item, ...(item.children ?? [])])
      .find((item) => item.path === path)?.label ??
    "Module Preview";
  const closeOverlays = () => {
    setNotificationOpen(false);
    setProfileOpen(false);
  };

  return (
    <div className={`admin-app ${collapsed ? "sidebar-collapsed" : ""}`}>
      <aside
        className={`admin-sidebar ${mobileOpen ? "mobile-open" : ""}`}
        aria-label="Administration navigation"
      >
        <div className="admin-brand">
          <span className="admin-brand-mark">S</span>
          <span className="admin-brand-copy">
            <strong>SHIPCO</strong>
            <small>GLOBAL LTD · ADMINISTRATION</small>
          </span>
          <button
            className="admin-sidebar-close"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          >
            ×
          </button>
        </div>
        <nav className="admin-nav">
          <span className="admin-nav-label">Workspace</span>
          {adminNavigation
            .filter((item) => hasPermission(user, item.permission))
            .map((item) => {
              const isActive =
                item.path === "/admin"
                  ? path === "/admin"
                  : path === item.path || path.startsWith(`${item.path}/`);
              const isExpanded = expanded.includes(item.path);
              return (
                <div className={`admin-nav-group ${isActive ? "active" : ""}`} key={item.path}>
                  <div className="admin-nav-row">
                    <AdminLink
                      to={item.children ? item.children[0].path : item.path}
                      onClick={() => setMobileOpen(false)}
                    >
                      <AdminIcon name={item.icon} />
                      <span>{item.label}</span>
                    </AdminLink>
                    {item.children && (
                      <button
                        aria-label={`${isExpanded ? "Collapse" : "Expand"} ${item.label}`}
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpanded((current) =>
                            current.includes(item.path)
                              ? current.filter((entry) => entry !== item.path)
                              : [...current, item.path],
                          )
                        }
                      >
                        <AdminIcon name="chevron" size={15} />
                      </button>
                    )}
                  </div>
                  {item.children && isExpanded && (
                    <div className="admin-subnav">
                      {item.children
                        .filter((child) => hasPermission(user, child.permission))
                        .map((child) => (
                          <AdminLink
                            key={child.path}
                            to={child.path}
                            className={path === child.path ? "active" : ""}
                            onClick={() => setMobileOpen(false)}
                          >
                            <span>{child.label}</span>
                            {!child.implemented && <small>Later</small>}
                          </AdminLink>
                        ))}
                    </div>
                  )}
                </div>
              );
            })}
        </nav>
        <div className="admin-sidebar-foot">
          <span className="demo-dot" />
          <div>
            <strong>{demoMode ? "Frontend demonstration" : "API session verified"}</strong>
            <small>{demoMode ? "Not a real administrator session" : "Authorization enforced by Laravel"}</small>
          </div>
        </div>
      </aside>
      {mobileOpen && (
        <button
          className="admin-drawer-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div className="admin-workspace">
        <header className="admin-topbar">
          <div className="admin-topbar-start">
            <button
              className="admin-sidebar-toggle"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() =>
                window.innerWidth <= 1024 ? setMobileOpen(true) : setCollapsed(!collapsed)
              }
            >
              <AdminIcon name="menu" />
            </button>
            <div className="admin-location">
              <div className="admin-breadcrumbs">
                <span>Administration</span>
                <b>/</b>
                <span>{title}</span>
              </div>
              <h1>{title}</h1>
            </div>
          </div>
          <div className="admin-topbar-actions">
            <label className="admin-global-search">
              <AdminIcon name="search" size={17} />
              <span className="sr-only">Search administration</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search workspace…"
              />
              {search && <small>Search API pending</small>}
            </label>
            <div className="admin-popover-wrap">
              <button
                className="admin-icon-button"
                aria-label={`Notifications, ${unread} unread`}
                aria-expanded={notificationOpen}
                onClick={() => {
                  setNotificationOpen(!notificationOpen);
                  setProfileOpen(false);
                }}
              >
                <AdminIcon name="bell" />
                {unread > 0 && <span>{unread}</span>}
              </button>
              {notificationOpen && (
                <div className="admin-popover notification-panel">
                  <div className="popover-heading">
                    <div>
                      <strong>Notifications</strong>
                      <small>{unread} unread · demonstration data</small>
                    </div>
                    <button
                      onClick={() =>
                        setNotifications((items) => items.map((item) => ({ ...item, read: true })))
                      }
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="notification-list">
                    {visibleNotifications.slice(0, 5).map((item) => (
                      <button
                        className={item.read ? "" : "unread"}
                        key={item.id}
                        onClick={() =>
                          setNotifications((items) =>
                            items.map((entry) =>
                              entry.id === item.id ? { ...entry, read: true } : entry,
                            ),
                          )
                        }
                      >
                        <i />
                        <span>
                          <strong>{item.title}</strong>
                          <small>{item.detail}</small>
                          <time>{item.timestamp}</time>
                        </span>
                      </button>
                    ))}
                  </div>
                  <AdminLink
                    to="/admin/notifications"
                    className="popover-footer"
                    onClick={closeOverlays}
                  >
                    View all notifications <AdminIcon name="arrow" size={16} />
                  </AdminLink>
                </div>
              )}
            </div>
            <div className="admin-popover-wrap">
              <button
                className="admin-profile-trigger"
                aria-expanded={profileOpen}
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotificationOpen(false);
                }}
              >
                <span>{user.initials}</span>
                <div>
                  <strong>{user.displayName}</strong>
                  <small>{user.role.name}</small>
                </div>
                <AdminIcon name="chevron" size={14} />
              </button>
              {profileOpen && (
                <div className="admin-popover profile-menu">
                  <div className="profile-summary">
                    <span>{user.initials}</span>
                    <div>
                      <strong>{user.displayName}</strong>
                      <small>{user.email}</small>
                    </div>
                  </div>
                  <AdminLink to="/admin/profile" onClick={closeOverlays}>
                    My Profile
                  </AdminLink>
                  <AdminLink to="/admin/account-security" onClick={closeOverlays}>
                    Account Security
                  </AdminLink>
                  <AdminLink to="/admin/account-security#password" onClick={closeOverlays}>
                    Change Password
                  </AdminLink>
                  <button className="sign-out-link" onClick={() => { closeOverlays(); void auth.logout(); }}>Sign Out</button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}
