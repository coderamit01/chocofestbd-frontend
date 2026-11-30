import { ADMIN_LOGIN_PATH, AUTH_ROUTES, LOGIN_PATH, PROTECTED_ROUTES, ROLE_HOME, type LoginPortal } from "@/config/routes";
import type { UserRole } from "@/types/auth";

export const matchesPrefix = (pathname: string, prefix: string) =>
  pathname === prefix || pathname.startsWith(`${prefix}/`);

export const findProtectedRoute = (pathname: string) =>
  PROTECTED_ROUTES.filter((r) => matchesPrefix(pathname, r.prefix)).sort(
    (a, b) => b.prefix.length - a.prefix.length,
  )[0];

export const isAuthRoute = (pathname: string) =>
  AUTH_ROUTES.some((p) => matchesPrefix(pathname, p));

export const homeFor = (role?: UserRole | null) =>
  (role ? ROLE_HOME[role] : "/") ?? "/";

export const isSafeRedirect = (url: string | null): url is string =>
  !!url && url.startsWith("/") && !url.startsWith("//");

export const isAdminPath = (pathname: string) => matchesPrefix(pathname, "/admin");

export const loginPathFor = (pathname: string) => (isAdminPath(pathname) ? ADMIN_LOGIN_PATH : LOGIN_PATH);

export const portalRedirect = (portal: LoginPortal, callback: string | null, role?: UserRole | null) =>
  isSafeRedirect(callback) && isAdminPath(callback) === (portal === "staff") && callback !== ADMIN_LOGIN_PATH
    ? callback
    : homeFor(role);
