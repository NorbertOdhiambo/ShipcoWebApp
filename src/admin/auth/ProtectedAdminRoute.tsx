import { useEffect, type ReactNode } from "react";
import { useAuth } from "./AuthProvider";
import { canShowProtected } from "./state";
import { adminNavigate } from "../components/AdminShell";

export function ProtectedAdminRoute({ children }: { children: ReactNode }) {
  const auth = useAuth();
  useEffect(() => {
    if (auth.status === "unauthenticated") {
      const destination = window.location.pathname + window.location.search + window.location.hash;
      window.history.replaceState({}, "", `/admin/login?redirect=${encodeURIComponent(destination)}`);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  }, [auth.status]);
  if (canShowProtected(auth.status)) return children;
  return <main className="admin-auth-main"><div className="admin-auth-card" role="status">
    <h1>{auth.status === "unavailable" ? "Authentication service unavailable" : auth.status === "error" ? "Authentication error" : "Checking administrator session…"}</h1>
    <p>{auth.error ?? "Protected content remains hidden while your session is checked."}</p>
    {["error", "unavailable"].includes(auth.status) && <><button className="admin-primary-button" onClick={() => void auth.refresh()}>Retry connection</button><button className="admin-back-link" onClick={() => adminNavigate("/admin/login")}>Go to login</button></>}
  </div></main>;
}
