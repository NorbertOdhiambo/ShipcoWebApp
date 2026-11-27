import { useEffect } from "react";
import { AuthProvider, useAuth } from "./auth/AuthProvider";
import { ProtectedAdminRoute } from "./auth/ProtectedAdminRoute";
import { demoMode } from "./auth/state";
import { AdminShell } from "./components/AdminShell";
import { AdminForgotPassword, AdminInvitation, AdminLogin } from "./pages/AuthPages";
import { Dashboard } from "./pages/Dashboard";
import {
  AccountSecurity,
  ModulePlaceholder,
  NotificationsPage,
  ProfilePage,
} from "./pages/AdminPages";
import "./admin.css";

export function AdminApp({ path }: { path: string }) {
  return <AuthProvider><AdminContent path={path} /></AuthProvider>;
}

function AdminContent({ path }: { path: string }) {
  const { user, changeRole } = useAuth();

  useEffect(() => {
    const titles: Record<string, string> = {
      "/admin": "Administration Dashboard | Shipco Global Ltd",
      "/admin/login": "Administrator Login | Shipco Global Ltd",
      "/admin/forgot-password": "Password Recovery | Shipco Global Ltd",
      "/admin/invitation": "Administrator Invitation | Shipco Global Ltd",
      "/admin/account-security": "Account Security | Shipco Global Ltd",
      "/admin/notifications": "Notifications | Shipco Global Ltd",
      "/admin/profile": "My Profile | Shipco Global Ltd",
    };
    document.title = titles[path] ?? "Shipco Administration";
  }, [path]);

  if (path === "/admin/login") return <AdminLogin />;
  if (path === "/admin/forgot-password") return <AdminForgotPassword />;
  if (path === "/admin/invitation") return <AdminInvitation />;

  if (!user) return <ProtectedAdminRoute><span /></ProtectedAdminRoute>;
  let page = <ModulePlaceholder path={path} />;
  if (path === "/admin") page = demoMode ? <Dashboard user={user} onRoleChange={changeRole} /> : <section className="admin-panel admin-security-card"><h2>Welcome, {user.displayName}</h2><p>Your session was verified by the configured API. Operational dashboard data is not connected.</p></section>;
  if (path === "/admin/notifications") page = <NotificationsPage user={user} />;
  if (path === "/admin/account-security") page = <AccountSecurity />;
  if (path === "/admin/profile") page = <ProfilePage user={user} />;

  return (
    <ProtectedAdminRoute><AdminShell path={path} user={user}>
      {page}
    </AdminShell></ProtectedAdminRoute>
  );
}
