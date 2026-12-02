import { expect, it } from "vitest";
import { publicPageCacheControl, publicPagePaths, publicStaticPagePaths } from "../../src/lib/public-cache";

it("cachea las páginas públicas sin activar Neon", () => {
  expect(publicPageCacheControl).toBe(
    "public, max-age=300, s-maxage=86400, stale-while-revalidate=86400",
  );
  expect(publicPagePaths).toEqual([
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
  ]);
});

it("prerenderiza las vistas públicas locales de datos", () => {
  expect(publicStaticPagePaths).toEqual([
    "/ciudades",
    "/ciudades/:slug",
    "/costo-de-vida",
    "/seguridad",
    "/ruido",
  ]);
});
