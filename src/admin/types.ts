export type Permission =
  | "dashboard.view"
  | "website.view"
  | "website.manage"
  | "enquiries.view"
  | "enquiries.manage"
  | "recruitment.view"
  | "recruitment.manage"
  | "cargo.view"
  | "cargo.manage"
  | "administrators.view"
  | "administrators.manage"
  | "audit.view"
  | "settings.manage";

export interface AdminRole {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
}

export interface AdminUser {
  id: string;
  displayName: string;
  email: string;
  initials: string;
  role: AdminRole;
}

export interface AdminNotification {
  id: string;
  category:
    | "enquiry"
    | "quote"
    | "application"
    | "cargo"
    | "publishing"
    | "invitation"
    | "security";
  title: string;
  detail: string;
  timestamp: string;
  read: boolean;
  permission?: Permission;
}

export interface DashboardStat {
  id: string;
  label: string;
  value: number;
  context: string;
  icon: string;
  permission: Permission;
}

export interface ActivityRecord {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  category: string;
  permission: Permission;
}

export interface AdminNavItem {
  label: string;
  path: string;
  icon: string;
  permission?: Permission;
  implemented?: boolean;
  children?: AdminNavItem[];
}

export interface ApiEnvelope<T> {
  data: T;
  message?: string;
  meta?: Record<string, unknown>;
}

export interface ApiValidationError {
  message: string;
  errors?: Record<string, string[]>;
  status: number;
}

export interface AuthState {
  status: "idle" | "loading" | "authenticated" | "unauthenticated" | "error";
  user: AdminUser | null;
  error: string | null;
}
