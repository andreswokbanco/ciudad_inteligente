import { expect, it } from "vitest";
import { publicPageCacheControl, publicPagePaths } from "../../src/lib/public-cache";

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
