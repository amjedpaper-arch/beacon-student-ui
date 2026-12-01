"use client";

/**
 * Thin navigation layer over next/navigation that keeps the call-sites of the original
 * prototype (`<Link to params search>` / `navigate({ to, search, replace })`) unchanged.
 */
import NextLink from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, type ComponentProps } from "react";

type Params = Record<string, string>;
type Search = Record<string, string | number | boolean | undefined>;

export type NavTarget = { to?: string; params?: Params; search?: Search; href?: string };

function fillParams(to: string, params?: Params): string {
  return to.replace(/\$(\w+)/g, (_, k: string) => encodeURIComponent(params?.[k] ?? ""));
}

function toQuery(search?: Search): string {
  if (!search) return "";
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(search)) if (v !== undefined) q.set(k, String(v));
  const s = q.toString();
  return s ? `?${s}` : "";
}

export function buildHref({ to, params, search, href }: NavTarget, currentPath = "/"): string {
  if (href) return href;
  const path = to ? fillParams(to, params) : currentPath;
  return `${path}${toQuery(search)}`;
}

type Loose<T> = { [K in keyof T]?: T[K] | undefined };
type LinkProps = Loose<Omit<ComponentProps<typeof NextLink>, "href">> &
  Loose<NavTarget> & { activeOptions?: { exact?: boolean } | undefined };

export function Link({ to, params, search, href, activeOptions, ...rest }: LinkProps) {
  const pathname = usePathname();
  const target = buildHref({ ...(to ? { to } : {}), ...(params ? { params } : {}), ...(search ? { search } : {}), ...(href ? { href } : {}) }, pathname);
  const base = target.split("?")[0] ?? target;
  const exact = activeOptions?.exact ?? false;
  const active = exact ? pathname === base : base === "/" ? pathname === "/" : pathname === base || pathname.startsWith(`${base}/`);
  return <NextLink href={target} data-status={active ? "active" : "inactive"} {...(rest as Omit<ComponentProps<typeof NextLink>, "href">)} />;
}

export function useNavigate() {
  const router = useRouter();
  const pathname = usePathname();
  return useCallback(
    (opts: NavTarget & { replace?: boolean }) => {
      const url = buildHref(opts, pathname);
      if (opts.replace) router.replace(url);
      else router.push(url);
    },
    [router, pathname],
  );
}

/** Reads the query string and runs it through a validator (same shape as `validateSearch`). */
export function useAppSearch<T>(validate: (s: Record<string, unknown>) => T): T {
  const params = useSearchParams();
  const key = params.toString();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => validate(Object.fromEntries(new URLSearchParams(key))), [key]);
}
