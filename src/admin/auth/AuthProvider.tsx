import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { authService } from "../api/auth";
import { AdminApiError } from "../api/client";
import { createDemoUser } from "../demoData";
import type { AdminRole, AuthState } from "../types";
import { demoMode } from "./state";

function useAuthentication() {
  const [state, setState] = useState<AuthState>({ status: "initialising", user: null, error: null });
  const failed = (error: unknown) => {
    const status = error instanceof AdminApiError ? error.status : -1;
    setState({ status: status === 401 ? "unauthenticated" : status === 0 || status === 404 || status >= 500 ? "unavailable" : "error", user: null, error: error instanceof Error ? error.message : "Authentication failed." });
  };
  async function refresh() {
    setState({ status: "initialising", user: null, error: null });
    if (demoMode) { setState({ status: "demo", user: createDemoUser(), error: null }); return; }
    try { setState({ status: "authenticated", user: await authService.currentUser(), error: null }); } catch (error) { failed(error); }
  }
  useEffect(() => {
    void refresh();
    const expired = () => setState({ status: "unauthenticated", user: null, error: "Your session expired. Please sign in again." });
    window.addEventListener("admin:session-expired", expired);
    return () => window.removeEventListener("admin:session-expired", expired);
  }, []);
  return {
    ...state, refresh,
    async login(data: Parameters<typeof authService.login>[0]) {
      setState({ status: "loading", user: null, error: null });
      try {
        await authService.login(data);
        setState({ status: "authenticated", user: await authService.currentUser(), error: null });
      } catch (error) { failed(error); throw error; }
    },
    async logout() {
      try {
        if (!demoMode) await authService.logout();
        setState({ status: "unauthenticated", user: null, error: null });
      } catch (error) { failed(error); }
    },
    changeRole(role: AdminRole) { if (demoMode) setState({ status: "demo", user: createDemoUser(role), error: null }); },
  };
}
const AuthContext = createContext<ReturnType<typeof useAuthentication> | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const auth = useAuthentication();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("AuthProvider is required.");
  return auth;
}
