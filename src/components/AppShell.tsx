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
    <div className="flex min-h-screen w-full overflow-x-hidden">
      {/* Fondo oscuro en celular cuando se abre el menú desplegable */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Menú lateral: Drawer en Móvil (<768px), Colapsable en Tablet (768-1023px), Fijo en Escritorio (>=1024px) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-200 md:sticky md:top-0 md:h-screen md:shrink-0 ${
          mobileMenuOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0"
        } ${open ? "md:w-64" : "md:w-16"}`}
      >
        <div className="flex h-16 items-center justify-between gap-3 px-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary font-display text-primary-foreground">
              P
            </div>
            {(open || mobileMenuOpen) && (
              <div className="min-w-0 leading-tight">
                <p className="truncate font-display text-sm sm:text-base">
                  CESFAM Portezuelo
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  Atención domiciliaria VDI
                </p>
              </div>
            )}
          </div>
          {mobileMenuOpen && (
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md p-1.5 hover:bg-sidebar-accent md:hidden"
              aria-label="Cerrar menú"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav className="mt-2 flex-1 space-y-1 overflow-y-auto px-2 pb-4">
          {items.map((it) => {
            const active = path === it.to;
            return (
              <Link
                key={it.to}
                to={it.to}
                title={it.label}
                className={`flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm transition-colors sm:px-3 ${
                  active
                    ? "bg-sidebar-accent font-semibold shadow-sm"
                    : "hover:bg-sidebar-accent/60"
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
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleToggleSidebar}
              className="rounded-md border p-2 hover:bg-muted"
              aria-label="Alternar menú"
            >
              <PanelLeft className="h-4 w-4" />
            </button>
            <span className="rounded-full border bg-muted/60 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              Vista: {modoPantalla}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground sm:gap-3 sm:text-sm">
            <span className="flex items-center gap-1.5 font-medium">
              <span
                className={`h-2 w-2 rounded-full ${
                  online ? "pulse-dot bg-emerald-500" : "bg-amber-500"
                }`}
              />
              {online ? "En línea" : "Modo Offline"}
            </span>
            <span className="hidden lg:inline">
              · Coordinación · {new Date().toLocaleDateString("es-CL")}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>

        {/* Barra de navegación inferior táctil exclusiva para celular (<768px) */}
        <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t bg-background/95 py-1.5 backdrop-blur md:hidden">
          {mobileBottomItems.map((it) => {
            const active = path === it.to;
            return (
              <Link
                key={it.to}
                to={it.to}
                className={`flex flex-col items-center gap-0.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground"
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
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl sm:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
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
      ? "bg-primary text-primary-foreground hover:bg-primary/90"
      : "border bg-card hover:bg-muted";
  return (
    <button
      {...p}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${v} ${
        p.className ?? ""
      }`}
    >
      {children}
    </button>
  );
}