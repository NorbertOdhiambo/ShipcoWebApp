import { useEffect, useState } from "react";
import { createDemoUser } from "./demoData";
import type { AdminRole } from "./types";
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
  const [user, setUser] = useState(createDemoUser());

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

  const changeRole = (role: AdminRole) => setUser(createDemoUser(role));
  let page = <ModulePlaceholder path={path} />;
  if (path === "/admin") page = <Dashboard user={user} onRoleChange={changeRole} />;
  if (path === "/admin/notifications") page = <NotificationsPage user={user} />;
  if (path === "/admin/account-security") page = <AccountSecurity />;
  if (path === "/admin/profile") page = <ProfilePage user={user} />;

  return (
    <AdminShell path={path} user={user}>
      {page}
    </AdminShell>
  );
}
