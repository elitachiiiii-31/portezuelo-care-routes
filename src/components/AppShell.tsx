import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  DatabaseZap,
  Map,
  Route as RouteIcon,
  Activity,
  ShieldCheck,
  Stethoscope,
  Car,
  Truck,
  LogIn,
  PanelLeft,
  X,
} from "lucide-react";

const items = [
  { to: "/", label: "Dashboard", shortLabel: "Inicio", icon: LayoutDashboard },
  { to: "/integracion", label: "Integración Rayen", shortLabel: "Rayen", icon: DatabaseZap },
  { to: "/mapa", label: "Georreferenciación", shortLabel: "Mapa", icon: Map },
  { to: "/planificador", label: "Planificador", shortLabel: "Rutas", icon: RouteIcon },
  { to: "/supervision", label: "Supervisión", shortLabel: "Superv.", icon: Activity },
  { to: "/moviles", label: "Estado Móviles", shortLabel: "Móviles", icon: Truck },
  { to: "/terreno", label: "Vista Terreno", shortLabel: "Terreno", icon: Stethoscope },
  { to: "/chofer", label: "Vista Chofer", shortLabel: "Chofer", icon: Car },
  { to: "/auditoria", label: "Auditoría", shortLabel: "Auditoría", icon: ShieldCheck },
  { to: "/login", label: "Iniciar Sesión", shortLabel: "Acceso", icon: LogIn },
] as const;

const mobileBottomItems = [
  { to: "/", label: "Inicio", icon: LayoutDashboard },
  { to: "/planificador", label: "Rutas", icon: RouteIcon },
  { to: "/terreno", label: "Terreno", icon: Stethoscope },
  { to: "/chofer", label: "Chofer", icon: Car },
  { to: "/moviles", label: "Móviles", icon: Truck },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [online, setOnline] = useState<boolean>(() =>
    typeof navigator !== "undefined" ? navigator.onLine : true
  );
  const [modoPantalla, setModoPantalla] = useState<
    "Móvil" | "Tablet" | "Web Escritorio"
  >("Web Escritorio");

  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const actualizarViewport = () => {
      const w = window.innerWidth;
      if (w < 768) {
        setModoPantalla("Móvil");
      } else if (w < 1024) {
        setModoPantalla("Tablet");
      } else {
        setModoPantalla("Web Escritorio");
      }
    };

    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);

    actualizarViewport();
    window.addEventListener("resize", actualizarViewport);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    return () => {
      window.removeEventListener("resize", actualizarViewport);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setOpen(false);
    }
  }, [path]);

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setMobileMenuOpen((prev) => !prev);
    } else {
      setOpen((prev) => !prev);
    }
  };

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-slate-50">
      {/* Fondo oscuro en celular cuando se abre el menú desplegable */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Menú lateral con degradado moderno Azul Cobalto -> Turquesa */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-800 bg-gradient-to-b from-slate-950 via-blue-950 to-teal-950 text-white transition-all duration-200 md:sticky md:top-0 md:h-screen md:shrink-0 ${
          mobileMenuOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0"
        } ${open ? "md:w-64" : "md:w-16"}`}
      >
        <div className="flex h-16 items-center justify-between gap-3 border-b border-white/10 px-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-tr from-blue-500 to-teal-400 font-bold text-white shadow-md">
              P
            </div>
            {(open || mobileMenuOpen) && (
              <div className="min-w-0 leading-tight">
                <p className="truncate font-bold tracking-tight text-white text-sm sm:text-base">
                  OptiRuta Portezuelo
                </p>
                <p className="truncate text-xs text-teal-200">
                  CESFAM Portezuelo · VDI
                </p>
              </div>
            )}
          </div>
          {mobileMenuOpen && (
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg p-1.5 text-slate-200 hover:bg-white/10 md:hidden"
              aria-label="Cerrar menú"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav className="mt-3 flex-1 space-y-1 overflow-y-auto px-2 pb-4">
          {items.map((it) => {
            const active = path === it.to;
            return (
              <Link
                key={it.to}
                to={it.to}
                title={it.label}
                className={`flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm transition-all sm:px-3 ${
                  active
                    ? "bg-gradient-to-r from-blue-600 to-teal-500 font-semibold text-white shadow-md"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                <it.icon className="h-4 w-4 shrink-0" />
                {(open || mobileMenuOpen) && (
                  <span className="truncate">{it.label}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Contenedor principal responsivo */}
      <div className="flex min-w-0 flex-1 flex-col pb-16 md:pb-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 shadow-2xs backdrop-blur sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleToggleSidebar}
              className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
              aria-label="Alternar menú"
            >
              <PanelLeft className="h-4 w-4" />
            </button>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              Vista: {modoPantalla}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs sm:gap-3 sm:text-sm">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                online
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  online ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              {online ? "En línea" : "Modo Offline"}
            </span>
            <span className="hidden font-medium text-slate-500 lg:inline">
              · DESAMU Portezuelo · {new Date().toLocaleDateString("es-CL")}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>

        {/* Barra de navegación inferior táctil exclusiva para celular (<768px) */}
        <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 py-1.5 shadow-lg backdrop-blur md:hidden">
          {mobileBottomItems.map((it) => {
            const active = path === it.to;
            return (
              <Link
                key={it.to}
                to={it.to}
                className={`flex flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[11px] transition-colors ${
                  active
                    ? "bg-blue-50 font-bold text-blue-700"
                    : "font-medium text-slate-500 hover:text-blue-600"
                }`}
              >
                <it.icon className="h-4 w-4" />
                <span>{it.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 pb-4">
      <div>
        <h1 className="bg-gradient-to-r from-blue-800 via-blue-600 to-teal-600 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
          {title}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

export function Btn({
  children,
  variant = "primary",
  ...p
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
}) {
  const v =
    variant === "primary"
      ? "bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-sm hover:from-blue-700 hover:to-teal-700"
      : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700";
  return (
    <button
      {...p}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all disabled:opacity-50 ${v} ${
        p.className ?? ""
      }`}
    >
      {children}
    </button>
  );
}