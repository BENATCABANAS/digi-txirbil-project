import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  Activity,
  AlertTriangle,
  CalendarDays,
  Clock3,
  Download,
  Factory,
  Gauge,
  PackageCheck,
  ShieldCheck,
  TimerReset,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function ProtectedPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  const kpis = [
    {
      label: "OEE de planta",
      value: "—",
      detail: "Vista KPI pendiente",
      icon: Gauge,
      stripe: "border-t-blue-500",
      accent: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
    },
    {
      label: "Piezas rechazadas",
      value: "—",
      detail: "Calidad del periodo",
      icon: AlertTriangle,
      stripe: "border-t-orange-500",
      accent: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
    },
    {
      label: "Entregas a tiempo",
      value: "—",
      detail: "OTD de las OF",
      icon: PackageCheck,
      stripe: "border-t-emerald-500",
      accent: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
    },
    {
      label: "Tiempo parado",
      value: "—",
      detail: "Horas registradas",
      icon: TimerReset,
      stripe: "border-t-violet-500",
      accent: "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300",
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#101827] via-blue-950 to-violet-950 px-5 py-6 text-white shadow-xl shadow-blue-950/15 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
        <div className="pointer-events-none absolute -right-16 -top-32 -z-10 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-1/3 -z-10 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-blue-100 backdrop-blur">
              <Activity className="h-3.5 w-3.5 text-cyan-300" />
              DIRECCIÓN DE PLANTA
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Panel de control
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/75 sm:text-base">
              Una visión clara de producción, calidad y entregas para decidir
              mejor cada turno.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-amber-300/20 bg-amber-300/10 px-3.5 py-2.5 text-xs font-medium text-amber-100">
              <span className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.8)]" />
              Indicadores en configuración
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[440px]">
            <div className="absolute -left-5 top-6 h-24 w-24 rounded-full bg-cyan-400/30 blur-2xl" />
            <div className="absolute -bottom-5 right-3 h-28 w-28 rounded-full bg-fuchsia-500/25 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-3">
              <div className="col-span-2 flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.09] p-4 shadow-lg shadow-black/10 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-gradient-to-br from-cyan-300 to-blue-500 p-3 text-blue-950 shadow-lg shadow-cyan-500/20">
                    <Factory className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Producción</p>
                    <p className="mt-0.5 text-xs text-blue-100/65">OEE · rendimiento · paradas</p>
                  </div>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,0.8)]" />
              </div>
              <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-emerald-400/20 to-teal-300/[0.06] p-4 shadow-lg shadow-black/10 backdrop-blur-md">
                <span className="mb-4 inline-flex rounded-xl bg-emerald-300/20 p-2.5 text-emerald-200">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold">Calidad</p>
                <p className="mt-1 text-xs text-blue-100/65">Rechazos y controles</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-orange-400/20 to-rose-300/[0.06] p-4 shadow-lg shadow-black/10 backdrop-blur-md">
                <span className="mb-4 inline-flex rounded-xl bg-orange-300/20 p-2.5 text-orange-200">
                  <PackageCheck className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold">Entregas</p>
                <p className="mt-1 text-xs text-blue-100/65">Seguimiento de OF</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-950/70">
        <p className="px-1 text-sm font-medium text-slate-600 dark:text-slate-300">
          Explora el rendimiento de la planta
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="relative">
            <span className="sr-only">Periodo</span>
            <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select
              disabled
              className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-9 pr-9 text-sm text-slate-600 shadow-sm disabled:cursor-not-allowed disabled:opacity-70 sm:w-[170px] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              defaultValue="periodo"
            >
              <option value="periodo">Último trimestre</option>
            </select>
          </label>
          <label className="relative">
            <span className="sr-only">Máquina</span>
            <Wrench className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select
              disabled
              className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-9 pr-9 text-sm text-slate-600 shadow-sm disabled:cursor-not-allowed disabled:opacity-70 sm:w-[150px] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              defaultValue="todas"
            >
              <option value="todas">Todas las máquinas</option>
            </select>
          </label>
          <Button disabled variant="outline" className="h-10 gap-2 rounded-lg border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300">
            <Download className="h-4 w-4" />
            Exportar
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card
              key={kpi.label}
              className={`group overflow-hidden rounded-xl border border-slate-200/80 border-t-4 ${kpi.stripe} bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950 dark:hover:shadow-black/20`}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {kpi.label}
                    </p>
                    <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                      {kpi.value}
                    </p>
                  </div>
                  <div className={`rounded-xl p-3 transition-transform duration-200 group-hover:scale-105 ${kpi.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <Clock3 className="h-3.5 w-3.5 text-slate-400" />
                  {kpi.detail}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.45fr)]">
        <Card className="overflow-hidden rounded-xl border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <CardHeader className="flex-row items-center justify-between space-y-0 border-b border-slate-100 bg-gradient-to-r from-blue-50/80 to-white px-5 py-4 dark:border-slate-800 dark:from-blue-950/30 dark:to-slate-950">
            <div>
              <CardTitle className="text-base text-slate-950 dark:text-white">
                Evolución del OEE
              </CardTitle>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Por máquina y mes</p>
            </div>
            <div className="rounded-lg bg-blue-100 p-2 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
              <TrendingUp className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="p-5">
            <div className="flex h-[280px] flex-col items-center justify-center rounded-xl border border-dashed border-blue-200 bg-gradient-to-br from-blue-50/70 via-white to-violet-50/70 px-4 text-center dark:border-slate-700 dark:from-blue-950/20 dark:via-slate-900/40 dark:to-violet-950/20">
              <div className="mb-3 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 p-3 text-white shadow-lg shadow-blue-500/20">
                <Activity className="h-6 w-6" />
              </div>
              <p className="font-semibold text-slate-700 dark:text-slate-200">
                Aquí cobrará vida la producción
              </p>
              <p className="mt-1 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
                Conecta la vista de KPI para explorar la evolución mensual del
                OEE con datos reales de cada máquina:
                <code className="ml-1 rounded bg-slate-200/70 px-1 py-0.5 text-xs dark:bg-slate-800">
                  v_kpi_maquina_mes
                </code>
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden rounded-xl border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <CardHeader className="border-b border-slate-100 bg-gradient-to-r from-violet-50/80 to-white px-5 py-4 dark:border-slate-800 dark:from-violet-950/20 dark:to-slate-950">
            <CardTitle className="text-base text-slate-950 dark:text-white">
              Estado de la analítica
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5">
            <div className="space-y-3">
              {[
                ["OEE por máquina", "Pendiente"],
                ["Rechazo por turno", "Pendiente"],
                ["OTD por cliente", "Pendiente"],
                ["Pareto de incidencias", "Pendiente"],
              ].map(([name, status], index) => (
                <div
                  key={name}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 px-3 py-3 transition-colors hover:border-violet-200 hover:bg-violet-50/50 dark:border-slate-800 dark:hover:border-violet-900 dark:hover:bg-violet-950/20"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-100 to-blue-100 text-xs font-bold text-violet-700 dark:from-violet-950 dark:to-blue-950 dark:text-violet-300">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                      {name}
                    </span>
                  </div>
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <p className="text-right text-xs text-slate-400">
        Sesión: {String(data.claims.email ?? "")}
      </p>
    </div>
  );
}
