export const demoMode = import.meta.env.VITE_ADMIN_DEMO_MODE === "true";
export const publicAuthRoutes = ["/admin/login", "/admin/forgot-password", "/admin/invitation"];
export function safeDestination(value: string | null) {
  if (!value || !/^\/admin(?:\/|$|\?)/.test(value) || /[\\\r\n]/.test(value) || publicAuthRoutes.some((route) => value.split(/[?#]/)[0] === route)) return "/admin";
  return value;
}
export function canShowProtected(status: string) {
  return status === "authenticated" || status === "demo";
}
