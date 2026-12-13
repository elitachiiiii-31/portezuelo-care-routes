import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, UserCheck, ShieldCheck, Stethoscope, Car } from "lucide-react";
import { PageHeader, Btn } from "../components/AppShell";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

interface CuentaDemo {
  username: string;
  password: string;
  nombre: string;
  rol: "COORDINADOR" | "CLINICO" | "CHOFER";
  rutaDestino: "/" | "/terreno" | "/chofer";
  movilAsignado: string;
  descripcion: string;
}

const CUENTAS_INSTITUCIONALES: CuentaDemo[] = [
  {
    username: "coord.portezuelo",
    password: "Portezuelo2026!",
    nombre: "Coordinación VDI · CESFAM Portezuelo",
    rol: "COORDINADOR",
    rutaDestino: "/",
    movilAsignado: "Flota Completa (6 + 1 SUR)",
    descripcion: "Dashboard, Rayen, Planificador VRPTW, Flota 4x4 y Auditoría",
  },
  {
    username: "carla.soto",
    password: "Terreno2026!",
    nombre: "Enf. Carla Soto (VDI / Dep. Severa)",
    rol: "CLINICO",
    rutaDestino: "/terreno",
    movilAsignado: "Móvil 1 · Camioneta 4x4 (PTZ-4X4-01)",
    descripcion: "Vista Terreno Offline-First, GPS y Registro Paciente",
  },
  {
    username: "marcos.ruiz",
    password: "Chofer2026!",
    nombre: "Marcos Ruiz (Conductor Institucional)",
    rol: "CHOFER",
    rutaDestino: "/chofer",
    movilAsignado: "Móvil 2 · Camioneta 4x4 (PTZ-4X4-02)",
    descripcion: "Hoja de Ruta GPS, WhatsApp y Ahorro Km",
  },
];

function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("coord.portezuelo");
  const [password, setPassword] = useState("Portezuelo2026!");
  const [error, setError] = useState("");

  function iniciarSesion(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const cuenta = CUENTAS_INSTITUCIONALES.find(
      (c) =>
        c.username.toLowerCase() === username.trim().toLowerCase() &&
        c.password === password
    );

    if (!cuenta) {
      setError("Credenciales inválidas. Verifica usuario y contraseña institucional.");
      return;
    }

    localStorage.setItem(
      "optiruta_sesion_activa",
      JSON.stringify({
        username: cuenta.username,
        nombre: cuenta.nombre,
        rol: cuenta.rol,
        movilAsignado: cuenta.movilAsignado,
        loginAt: new Date().toISOString(),
      })
    );
    navigate({ to: cuenta.rutaDestino });
  }

  function seleccionarPerfilRapido(cuenta: CuentaDemo) {
    setUsername(cuenta.username);
    setPassword(cuenta.password);
    setError("");
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <PageHeader
        title="Control de Acceso Institucional (RBAC)"
        subtitle="Autenticación por perfil operativo · CESFAM Portezuelo (Cumplimiento Ley N° 19.628 / OWASP)"
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Formulario principal de ingreso */}
        <form
          onSubmit={iniciarSesion}
          className="space-y-4 rounded-2xl border bg-card p-6 shadow-xs"
        >
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-100 text-blue-700">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Iniciar Sesión</h2>
              <p className="text-xs text-muted-foreground">
                Ingresa tus credenciales asignadas por DESAMU
              </p>
            </div>
          </div>

          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Usuario Institucional
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-xl border bg-background px-3 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Contraseña
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border bg-background px-3 py-2.5 text-sm"
            />
          </div>

          <Btn type="submit" className="w-full py-2.5">
            <UserCheck className="h-4 w-4" />
            Ingresar al Sistema
          </Btn>
        </form>

        {/* Tarjetas de acceso rápido por perfil para evaluación / demostración */}
        <div className="space-y-3 rounded-2xl border bg-slate-50/80 p-5">
          <h3 className="text-sm font-bold text-slate-800">
            Perfiles de Validación (Acceso Rápido 1 Clic)
          </h3>
          <p className="text-xs text-slate-500">
            Selecciona un estamento para autocompletar credenciales y probar su vista dedicada:
          </p>

          {CUENTAS_INSTITUCIONALES.map((c) => (
            <button
              key={c.username}
              type="button"
              onClick={() => seleccionarPerfilRapido(c)}
              className="w-full rounded-xl border bg-white p-3.5 text-left transition hover:border-blue-400 hover:shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
                  {c.rol === "COORDINADOR" && <ShieldCheck className="h-4 w-4 text-blue-600" />}
                  {c.rol === "CLINICO" && <Stethoscope className="h-4 w-4 text-teal-600" />}
                  {c.rol === "CHOFER" && <Car className="h-4 w-4 text-amber-600" />}
                  {c.nombre}
                </span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                  {c.username}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-600">{c.descripcion}</p>
              <p className="mt-1 text-[11px] font-medium text-blue-700">
                Asignación: {c.movilAsignado}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}