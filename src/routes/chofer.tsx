import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  Navigation,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import { PageHeader, Btn } from "../components/AppShell";
import { FLOTA_REAL_PORTEZUELO } from "../data/flotaPortezuelo";

export const Route = createFileRoute("/chofer")({
  component: VistaChoferPage,
});

interface ParadaChofer {
  id: string;
  movil: string;
  hora: string;
  paciente: string;
  telefono: string;
  sector: string;
  dificilAcceso: boolean;
  referencia: string;
  lat: number;
  lng: number;
  kmTramo: number;
  confirmacion: "Pendiente aviso" | "Confirmada" | "Cancelada";
}

const MOVILES_OPERATIVOS = FLOTA_REAL_PORTEZUELO.filter(
  (m) => !m.estadoOperativo.includes("Inoperativo")
);

const PARADAS_INICIALES: ParadaChofer[] = [
  {
    id: "p-1",
    movil: MOVILES_OPERATIVOS[0].nombre,
    hora: "08:30",
    paciente: "Rosa Henríquez",
    telefono: "56981234567",
    sector: "Chudal (Camino Difícil · 4x4)",
    dificilAcceso: true,
    referencia: "Ruta N-620 hacia Chudal (zona amarilla), portón verde",
    lat: -36.551,
    lng: -72.482,
    kmTramo: 14.2,
    confirmacion: "Confirmada",
  },
  {
    id: "p-2",
    movil: MOVILES_OPERATIVOS[0].nombre,
    hora: "09:45",
    paciente: "Ernestina Sáez",
    telefono: "56985678901",
    sector: "Llahuecuy (Camino Difícil · 4x4)",
    dificilAcceso: true,
    referencia: "Sector Llahuecuy (zona amarilla), segunda casa tras puente",
    lat: -36.518,
    lng: -72.475,
    kmTramo: 11.8,
    confirmacion: "Pendiente aviso",
  },
  {
    id: "p-3",
    movil: MOVILES_OPERATIVOS[1].nombre,
    hora: "09:00",
    paciente: "Carlos Mendoza",
    telefono: "56983456789",
    sector: "PSR Capellanía (Ronda 1°, 3° y 4° Mar + 2° Mié)",
    dificilAcceso: false,
    referencia: "Frente a Posta de Salud Rural Capellanía",
    lat: -36.472,
    lng: -72.465,
    kmTramo: 16.5,
    confirmacion: "Confirmada",
  },
  {
    id: "p-4",
    movil: MOVILES_OPERATIVOS[2].nombre,
    hora: "10:15",
    paciente: "Héctor Muñoz",
    telefono: "56982345678",
    sector: "Portezuelo Urbano (Ruta Pavimentada)",
    dificilAcceso: false,
    referencia: "Pasaje cercano a plaza, casa reja blanca",
    lat: -36.533,
    lng: -72.438,
    kmTramo: 3.4,
    confirmacion: "Confirmada",
  },
  {
    id: "p-5",
    movil: MOVILES_OPERATIVOS[3].nombre,
    hora: "11:00",
    paciente: "Luis Cartes",
    telefono: "56984567890",
    sector: "PSR Cucha Cox (Ronda 3° Mié y 4° Jue)",
    dificilAcceso: false,
    referencia: "Camino principal hacia Posta Rural Cucha Cox",
    lat: -36.589,
    lng: -72.411,
    kmTramo: 18.0,
    confirmacion: "Confirmada",
  },
];

function VistaChoferPage() {
  const [movilActivo, setMovilActivo] = useState<string>(
    MOVILES_OPERATIVOS[0].nombre
  );
  const [paradas, setParadas] = useState<ParadaChofer[]>(PARADAS_INICIALES);

  const movilInfo = useMemo(
    () => MOVILES_OPERATIVOS.find((m) => m.nombre === movilActivo),
    [movilActivo]
  );

  const paradasMovil = useMemo(
    () => paradas.filter((p) => p.movil === movilActivo),
    [paradas, movilActivo]
  );

  const resumenKm = useMemo(() => {
    const activas = paradasMovil.filter((p) => p.confirmacion !== "Cancelada");
    const canceladas = paradasMovil.filter((p) => p.confirmacion === "Cancelada");
    const kmActivos = activas.reduce((acc, p) => acc + p.kmTramo, 0);
    const kmAhorrados = canceladas.reduce((acc, p) => acc + p.kmTramo, 0);
    return {
      activas: activas.length,
      kmActivos: kmActivos.toFixed(1),
      kmAhorrados: kmAhorrados.toFixed(1),
    };
  }, [paradasMovil]);

  function cambiarConfirmacion(
    id: string,
    estado: "Pendiente aviso" | "Confirmada" | "Cancelada"
  ) {
    setParadas((prev) =>
      prev.map((p) => (p.id === id ? { ...p, confirmacion: estado } : p))
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <PageHeader
        title="Vista Chofer · Hoja de Ruta y Confirmación Previa"
        subtitle="Secuencia GPS parada a parada, filtro de vehículos 4x4 y ahorro por cancelación temprana"
      />

      <div className="grid grid-cols-1 gap-4 rounded-xl border bg-card p-4 md:grid-cols-3 md:items-end">
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Seleccionar Vehículo Operativo ({MOVILES_OPERATIVOS.length} disponibles de 6+1)
          </label>
          <select
            value={movilActivo}
            onChange={(e) => setMovilActivo(e.target.value)}
            className="w-full rounded-lg border bg-background px-3 py-2 text-sm font-semibold"
          >
            {MOVILES_OPERATIVOS.map((m) => (
              <option key={m.id} value={m.nombre}>
                {m.nombre} — {m.estadoOperativo}
              </option>
            ))}
          </select>
          {movilInfo && (
            <p className="mt-1.5 text-xs text-slate-500">
              Conductor: <strong>{movilInfo.chofer}</strong> · {movilInfo.observacionOficial}
            </p>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg border bg-background p-2">
            <span className="block text-[11px] text-muted-foreground">Paradas</span>
            <span className="text-base font-bold">{resumenKm.activas}</span>
          </div>
          <div className="rounded-lg border bg-background p-2">
            <span className="block text-[11px] text-muted-foreground">Km Ruta</span>
            <span className="text-base font-bold text-blue-700">{resumenKm.kmActivos}</span>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2">
            <span className="block text-[11px] text-emerald-700">Km Evitados</span>
            <span className="text-base font-bold text-emerald-700">{resumenKm.kmAhorrados}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {paradasMovil.length === 0 && (
          <div className="rounded-xl border bg-card p-6 text-center text-sm text-muted-foreground">
            Este vehículo no tiene visitas domiciliarias asignadas en el turno actual.
          </div>
        )}

        {paradasMovil.map((p, idx) => {
          const cancelada = p.confirmacion === "Cancelada";
          const waUrl = `https://wa.me/${p.telefono}?text=${encodeURIComponent(
            `Hola ${p.paciente}, le saludamos desde CESFAM Portezuelo. El móvil ${movilActivo} pasará hoy cerca de las ${p.hora} hrs por sector ${p.sector}. ¿Confirma recepción?`
          )}`;
          const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;

          return (
            <div
              key={p.id}
              className={`rounded-xl border p-4 transition-all ${
                cancelada ? "border-rose-200 bg-rose-50/40 opacity-75" : "bg-card"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-bold text-foreground">Parada #{idx + 1}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {p.hora} hrs
                    </span>
                    <span>·</span>
                    <span>{p.sector}</span>
                    <span>·</span>
                    <span className="font-semibold text-blue-700">{p.kmTramo} km</span>
                  </div>
                  <h3 className={`mt-1 text-lg font-bold ${cancelada ? "line-through text-slate-500" : ""}`}>
                    {p.paciente}
                  </h3>
                  <p className="text-xs text-slate-600">Ref. Rural: {p.referencia}</p>
                </div>

                <div className="flex items-center gap-2">
                  {p.dificilAcceso && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                      <AlertTriangle className="h-3.5 w-3.5" /> Zona Amarilla 4x4
                    </span>
                  )}
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      p.confirmacion === "Confirmada"
                        ? "bg-emerald-100 text-emerald-800"
                        : p.confirmacion === "Cancelada"
                        ? "bg-rose-100 text-rose-800"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {p.confirmacion}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border bg-white px-3 py-2 text-xs font-semibold hover:bg-slate-50"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  Avisar WhatsApp
                </a>

                <Btn
                  variant={p.confirmacion === "Confirmada" ? "primary" : "ghost"}
                  onClick={() => cambiarConfirmacion(p.id, "Confirmada")}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Confirmada
                </Btn>

                <Btn
                  variant="ghost"
                  onClick={() => cambiarConfirmacion(p.id, "Cancelada")}
                >
                  <XCircle className="h-4 w-4 text-rose-600" />
                  Cancelar (Ahorrar Km)
                </Btn>

                {!cancelada && (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 sm:ml-auto"
                  >
                    <Navigation className="h-4 w-4" />
                    Navegar GPS
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}