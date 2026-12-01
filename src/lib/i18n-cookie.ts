/** Cookie names shared by the server layout (first paint) and client code (updates). */
export const LOCALE_COOKIE = "beacon.locale";
export const SIDEBAR_COOKIE = "beacon.sidebar-collapsed";

export function writeCookie(name: string, value: string) {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=31536000; samesite=lax`;
}
