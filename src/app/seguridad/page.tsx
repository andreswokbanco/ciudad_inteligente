import Link from "next/link";
import { securitySource } from "@/config/security";
import security from "@/data/security-annual.json";
import { SecurityExplorer } from "./security-explorer";

export const metadata = { title: "Seguridad en Medellín" };
export const dynamic = "force-static";

export default function SecurityPage() {
  const latestYear = Math.max(...security.map(({ year }) => year));
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-7">
      <nav aria-label="Navegación" className="flex gap-4 text-sm font-medium text-emerald-900">
        <Link href="/" className="underline underline-offset-4">Inicio</Link>
        <Link href="/mapa" className="underline underline-offset-4">Mapa</Link>
      </nav>
      <h1 className="mb-2 mt-4 font-editorial text-4xl tracking-tight text-emerald-950 sm:text-5xl">Seguridad en Medellín</h1>
      <p className="mb-6 max-w-prose text-sm text-stone-700">
        Casos registrados para todo el municipio. El último año disponible en esta serie es {latestYear}.
      </p>
      <SecurityExplorer observations={security} />
      <p className="mt-5 text-sm text-stone-700">Datos del Sistema de Información para la Seguridad y la Convivencia (SISC) · Alcaldía de Medellín.</p>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-stone-700">
        <a className="underline underline-offset-4" href={securitySource.dataset}>Consolidado oficial de MEData</a>
        <a className="underline underline-offset-4" href={securitySource.license}>Licencia CC BY-SA 4.0</a>
      </p>
    </main>
  );
}
