export const publicPageCacheControl =
  "public, max-age=300, s-maxage=86400, stale-while-revalidate=86400";

export const publicPagePaths = [
  "/",
  "/mapa",
  "/zonas",
  "/comparador",
  "/seguridad",
  "/ruido",
  "/costo-de-vida",
  "/ciudades",
  "/ciudades/:path*",
  "/datos",
] as const;

export const publicStaticPagePaths = [
  "/ciudades",
  "/ciudades/:slug",
  "/costo-de-vida",
  "/seguridad",
  "/ruido",
] as const;
