import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Truck, AlertTriangle, CheckCircle2, XCircle, ClipboardList } from "lucide-react";
import { PageHeader, Btn } from "../components/AppShell";
import { FLOTA_REAL_PORTEZUELO, ESTADISTICAS_OFICIALES_CESFAM } from "../data/flotaPortezuelo";

export const Route = createFileRoute("/moviles")({
  component: EstadoMovilesPage,
});

interface RegistroBitacora {
  id: string;
  fecha: string;
  movil: string;
  motivo: string;
  odometroInicio: number;
  odometroFin: number;
  kmRecorridos: number;
}

function EstadoMovilesPage() {
  const [bitacoras, setBitacoras] = useState<RegistroBitacora[]>([
    {
      id: "bit-1",
      fecha: new Date().toLocaleDateString("es-CL"),
      movil: "Móvil 1 · Camioneta 4x4 (PTZ-4X4-01)",
      motivo: "Visita Domiciliaria Integral · Dependencia Severa (Chudal)",
      odometroInicio: 84120,
      odometroFin: 84158,
      kmRecorridos: 38,
    },
  ]);

  const [movilSel, setMovilSel] = useState(FLOTA_REAL_PORTEZUELO[0].nombre);
  const [motivo, setMotivo] = useState("Visita Domiciliaria Integral (VDI)");
  const [odoIni, setOdoIni] = useState("");
  const [odoFin, setOdoFin] = useState("");

  function registrarSalidaBitacora(e: React.FormEvent) {
    e.preventDefault();
    const ini = Number(odoIni);
    const fin = Number(odoFin);
    if (!ini || !fin || fin <= ini) return;

    setBitacoras((prev) => [
      {
        id: `bit-${Date.now()}`,
        fecha: new Date().toLocaleDateString("es-CL"),
        movil: movilSel,
        motivo,
        odometroInicio: ini,
        odometroFin: fin,
        kmRecorridos: fin - ini,
      },
      ...prev,
    ]);
    setOdoIni("");
    setOdoFin("");
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <PageHeader
        title="Flota Institucional Compartida y Bitácora VDI"
        subtitle="Dotación oficial CESFAM Portezuelo (SAI MU224T0001547): 6 vehículos base + 1 ambulancia SUR opcional"
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border bg-card p-4">
          <span className="text-xs text-muted-foreground">Flota Total Base</span>
          <p className="mt-1 text-2xl font-bold text-slate-900">6 + 1 SUR</p>
          <span className="text-[11px] text-slate-500">Uso compartido CESFAM</span>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
          <span className="text-xs text-emerald-800">Operativos Hoy</span>
          <p className="mt-1 text-2xl font-bold text-emerald-700">4 móviles</p>
          <span className="text-[11px] text-emerald-700">2 4x4 · 1 Furgón · 1 Amb.</span>
        </div>
        <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
          <span className="text-xs text-rose-800">Inoperativos (Accidente)</span>
          <p className="mt-1 text-2xl font-bold text-rose-700">2 móviles</p>
          <span className="text-[11px] text-rose-700">Descontados por siniestro</span>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
          <span className="text-xs text-amber-800">Restricción Camino Piedra</span>
          <p className="mt-1 text-2xl font-bold text-amber-700">1 móvil</p>
          <span className="text-[11px] text-amber-700">Excluido de zonas amarillas</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {FLOTA_REAL_PORTEZUELO.map((m) => {
          const esInoperativo = m.estadoOperativo.includes("Inoperativo");
          const esRestringido = m.estadoOperativo.includes("Restringido");

          return (
            <div
              key={m.id}
              className={`rounded-xl border p-4 shadow-2xs ${
                esInoperativo
                  ? "border-rose-200 bg-rose-50/40"
                  : esRestringido
                  ? "border-amber-200 bg-amber-50/40"
                  : "bg-card"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-blue-700" />
                  <h3 className="font-bold text-slate-900">{m.nombre}</h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    esInoperativo
                      ? "bg-rose-100 text-rose-800"
                      : esRestringido
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {esInoperativo ? (
                    <XCircle className="h-3.5 w-3.5" />
                  ) : esRestringido ? (
                    <AlertTriangle className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  {m.estadoOperativo}
                </span>
              </div>

              <div className="mt-3 space-y-1 text-xs text-slate-600">
                <p>
                  <strong>Tracción:</strong> {m.traccion} ·{" "}
                  <strong>Sectores Amarillos:</strong>{" "}
                  {m.aptoDificilAcceso ? "Apto (4x4)" : "No apto"}
                </p>
                <p>
                  <strong>Asignación:</strong> {m.sectorAsignado}
                </p>
                <p className="text-slate-500 italic">{m.observacionOficial}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border bg-card p-5">
        <div className="mb-4 flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-teal-700" />
          <div>
            <h2 className="text-lg font-bold">
              Bitácora Digital de Salidas y Kilometraje Exclusivo VDI (KPI-05)
            </h2>
            <p className="text-xs text-muted-foreground">
              Registra motivo de salida y odómetro para discriminar kilómetros de visitas domiciliarias ({ESTADISTICAS_OFICIALES_CESFAM.promedioMensual2026} visitas/mes en 2026).
            </p>
          </div>
        </div>

        <form onSubmit={registrarSalidaBitacora} className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <select
            value={movilSel}
            onChange={(e) => setMovilSel(e.target.value)}
            className="rounded-lg border bg-background px-3 py-2 text-sm"
          >
            {FLOTA_REAL_PORTEZUELO.filter((m) => !m.estadoOperativo.includes("Inoperativo")).map((m) => (
              <option key={m.id} value={m.nombre}>
                {m.nombre}
              </option>
            ))}
          </select>

          <select
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            className="rounded-lg border bg-background px-3 py-2 text-sm"
          >
            <option value="Visita Domiciliaria Integral (VDI)">Visita Domiciliaria Integral (VDI)</option>
            <option value="VDI Programa Dependencia Severa">VDI Programa Dependencia Severa</option>
            <option value="VDI Cuidados Paliativos Universales">VDI Cuidados Paliativos Universales</option>
            <option value="Ronda Rural PSR Capellanía / Cucha Cox">Ronda Rural PSR Capellanía / Cucha Cox</option>
          </select>

          <input
            type="number"
            required
            placeholder="Odómetro Inicio (km)"
            value={odoIni}
            onChange={(e) => setOdoIni(e.target.value)}
            className="rounded-lg border bg-background px-3 py-2 text-sm"
          />

          <input
            type="number"
            required
            placeholder="Odómetro Término (km)"
            value={odoFin}
            onChange={(e) => setOdoFin(e.target.value)}
            className="rounded-lg border bg-background px-3 py-2 text-sm"
          />

          <Btn type="submit">Registrar Salida</Btn>
        </form>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-slate-50 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-3 py-2">Fecha</th>
                <th className="px-3 py-2">Móvil</th>
                <th className="px-3 py-2">Motivo Oficial de Salida</th>
                <th className="px-3 py-2">Odómetro</th>
                <th className="px-3 py-2">Km VDI</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {bitacoras.map((b) => (
                <tr key={b.id}>
                  <td className="px-3 py-2">{b.fecha}</td>
                  <td className="px-3 py-2 font-medium">{b.movil}</td>
                  <td className="px-3 py-2">{b.motivo}</td>
                  <td className="px-3 py-2 text-xs text-slate-500">
                    {b.odometroInicio} → {b.odometroFin}
                  </td>
                  <td className="px-3 py-2 font-bold text-teal-700">{b.kmRecorridos} km</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}