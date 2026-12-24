export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.rafaelgaspardev.com";
export const ROUTES = [
  { method: "GET", path: "/", label: "home" },
  { method: "GET", path: "/projects", label: "projects" },
  { method: "POST", path: "/contact", label: "contact" },
] as const;
