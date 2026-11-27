import type { AdminRole, AdminUser } from "../types";
import { apiRequest, jsonRequest } from "./client";

export interface BackendAdministrator {
  id: string | number;
  name: string;
  email: string;
  status: "active" | "invited" | "suspended";
  roles: AdminRole[];
  permissions: string[];
  profile?: AdminUser["profile"];
}
export function mapAdministrator(user: BackendAdministrator): AdminUser {
  if (user.status !== "active") throw new Error("This administrator account is not active.");
  return {
    id: String(user.id), displayName: user.name, email: user.email,
    initials: user.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join(""),
    role: user.roles[0] ?? { id: "", name: "No assigned role", description: "", permissions: [] },
    roles: user.roles, permissions: user.permissions, status: user.status, profile: user.profile,
  };
}
export const authService = {
  currentUser: async () => mapAdministrator((await apiRequest<BackendAdministrator>("/api/user")).data),
  login: (data: { email: string; password: string; remember: boolean }) => jsonRequest<void>("/login", "POST", data),
  logout: () => jsonRequest<void>("/logout", "POST"),
  forgotPassword: (email: string) => jsonRequest<void>("/forgot-password", "POST", { email }),
  resetPassword: (data: { token: string; email: string; password: string; password_confirmation: string }) => jsonRequest<void>("/reset-password", "POST", data),
  validateInvitation: (token: string) => apiRequest<{ email: string }>(`/api/admin/invitations/validate?token=${encodeURIComponent(token)}`),
  acceptInvitation: (data: { token: string; password: string; password_confirmation: string }) => jsonRequest<void>("/api/admin/invitations/accept", "POST", data),
};
