import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  Droplets,
  Factory,
  Gauge,
  HeartPulse,
  Plane,
  ShieldCheck,
  TrainFront,
  Wind,
  Wrench,
} from "lucide-react";
import Link from "next/link";

const sectors = [
  {
    name: "Eólico",
    detail: "Componentes para energía eólica",
    icon: Wind,
    color: "from-sky-500 to-blue-600",
    tint: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300",
  },
  {
    name: "Ferroviario",
    detail: "Piezas para sistemas ferroviarios",
    icon: TrainFront,
    color: "from-orange-400 to-rose-500",
    tint: "bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300",
  },
  {
    name: "Aeronáutico",
    detail: "Fabricación de alta precisión",
    icon: Plane,
    color: "from-violet-500 to-fuchsia-500",
    tint: "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300",
  },
  {
    name: "Hidráulico",
    detail: "Componentes para sistemas hidráulicos",
    icon: Droplets,
    color: "from-cyan-400 to-teal-500",
    tint: "bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300",
  },
  {
    name: "Sanitario",
    detail: "Mecanizado para el sector sanitario",
    icon: HeartPulse,
    color: "from-emerald-400 to-green-600",
    tint: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
  },
];

const machines = [
  { code: "TC-01", name: "Torno CNC 2 ejes", year: 2012, cost: 45, shifts: 2 },
  {
    code: "TC-02",
    name: "Torno CNC con herramienta motorizada",
    year: 2019,
    cost: 55,
    shifts: 3,
  },
  {
    code: "TC-03",
    name: "Torno CNC de cabezal móvil",
    year: 2021,
    cost: 60,
    shifts: 3,
  },
  {
    code: "CM-01",
    name: "Centro de mecanizado vertical 3 ejes",
    year: 2015,
    cost: 50,
    shifts: 2,
  },
  {
    code: "CM-02",
    name: "Centro de mecanizado vertical 3 ejes",
    year: 2020,
    cost: 55,
    shifts: 3,
  },
  {
    code: "CM-03",
    name: "Centro de mecanizado 5 ejes",
    year: 2009,
    cost: 85,
    shifts: 3,
  },
  {
    code: "RE-01",
    name: "Rectificadora cilíndrica CNC",
    year: 2014,
    cost: 60,
    shifts: 2,
  },
  {
    code: "FC-01",
    name: "Fresadora convencional",
    year: 1998,
    cost: 35,
    shifts: 1,
  },
];

const numberFormat = new Intl.NumberFormat("es-ES");

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <SiteHeader />

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 left-1/4 -z-10 h-[30rem] w-[30rem] rounded-full bg-violet-500/25 blur-3xl" />
        <div className="mx-auto grid min-h-[580px] w-full max-w-[1440px] items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-white/[0.08] px-4 py-2 text-xs font-semibold tracking-[0.16em] text-cyan-100 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.8)]" />
              MECANIZADO DE PRECISIÓN · BIZKAIA
            </div>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Precisión que
              <span className="block bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
                mueve la industria.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-blue-100/80 sm:text-lg">
              Somos TXIRBIL Mecanizados. Convertimos planos exigentes en piezas
              de precisión, con experiencia, tecnología y compromiso con cada
              proyecto.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#quienes-somos"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-400 to-rose-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/25"
              >
                Conoce TXIRBIL
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/auth/login"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.08] px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/[0.14]"
              >
                Acceso a planta
                <ArrowDownRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-blue-100/75">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-300" />
                Calidad certificada ISO 9001
              </span>
              <span className="inline-flex items-center gap-2">
                <Wrench className="h-4 w-4 text-orange-300" />
                Experiencia desde 1994
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-8 top-12 h-32 w-32 rounded-full bg-cyan-400/25 blur-3xl" />
            <div className="absolute -bottom-8 right-0 h-40 w-40 rounded-full bg-fuchsia-500/25 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.08] p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-100/60">
                    TXIRBIL · PLANTA 4.0
                  </p>
                  <p className="mt-1 text-lg font-semibold">Fabricación con propósito</p>
                </div>
                <span className="rounded-xl bg-gradient-to-br from-orange-400 to-rose-500 p-3 shadow-lg shadow-rose-500/20">
                  <Factory className="h-5 w-5" />
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 py-5">
                {[
                  ["1994", "desde"],
                  ["34", "personas"],
                  ["8", "máquinas"],
                ].map(([value, label], index) => (
                  <div
                    key={label}
                    className={`rounded-2xl border p-3 sm:p-4 ${
                      index === 0
                        ? "border-cyan-300/20 bg-cyan-300/10"
                        : index === 1
                          ? "border-violet-300/20 bg-violet-300/10"
                          : "border-orange-300/20 bg-orange-300/10"
                    }`}
                  >
                    <p className="text-2xl font-bold sm:text-3xl">{value}</p>
                    <p className="mt-1 text-xs text-blue-100/65">{label}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
                <div className="mb-3 flex items-center justify-between text-xs text-blue-100/65">
                  <span>Capacidades de mecanizado</span>
                  <span>Bizkaia</span>
                </div>
                <div className="flex h-24 items-end gap-2">
                  {[
                    "h-10 bg-cyan-300",
                    "h-16 bg-blue-400",
                    "h-12 bg-violet-400",
                    "h-20 bg-orange-400",
                    "h-14 bg-rose-400",
                    "h-10 bg-emerald-300",
                    "h-[5.5rem] bg-sky-300",
                    "h-16 bg-fuchsia-400",
                    "h-12 bg-amber-300",
                    "h-20 bg-teal-300",
                    "h-14 bg-indigo-400",
                    "h-10 bg-orange-300",
                  ].map((color, index) => (
                    <span
                      key={index}
                      className={`w-full rounded-t-md opacity-90 ${color}`}
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-blue-100/45">
                  <span>TECNOLOGÍA</span>
                  <span>EXPERIENCIA</span>
                  <span>PRECISIÓN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="quienes-somos"
        className="mx-auto grid w-full max-w-[1440px] gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:px-8 lg:py-24"
      >
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-300">
            Quiénes somos
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Un taller con historia.
            <span className="block text-slate-400 dark:text-slate-500">
              Una planta mirando al futuro.
            </span>
          </h2>
        </div>
        <div className="space-y-5 text-base leading-7 text-slate-600 dark:text-slate-300">
          <p>
            TXIRBIL Mecanizados es una empresa familiar de segunda generación
            especializada en mecanizado de precisión por subcontratación.
            Desde 1994 trabajamos desde la margen izquierda de Bizkaia,
            fabricando piezas a plano para clientes industriales.
          </p>
          <p>
            Nuestro equipo combina experiencia de taller, oficina técnica,
            calidad y mantenimiento. La plataforma TXIRBIL Planta 4.0 acompaña
            esa experiencia con herramientas digitales para gestionar la
            producción y tomar decisiones basadas en datos.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300">
              ISO 9001
            </span>
            <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:border-violet-900 dark:bg-violet-950/50 dark:text-violet-300">
              EN 9100 en proceso
            </span>
            <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700 dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-300">
              10 clientes recurrentes
            </span>
          </div>
        </div>
      </section>

      <section
        id="proyecto"
        className="border-y border-slate-200/80 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40 sm:py-20"
      >
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-cyan-300/40 blur-3xl dark:bg-cyan-500/20" />
            <div className="absolute -bottom-5 -right-4 h-36 w-36 rounded-full bg-violet-300/40 blur-3xl dark:bg-violet-500/20" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-xl shadow-blue-950/10 dark:border-slate-700">
              <Image
                src="/txirbil-planta.svg"
                width={760}
                height={520}
                alt="Ilustración de una máquina CNC y un panel digital para controlar la producción"
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <span className="absolute -bottom-4 left-4 rounded-xl border border-white/70 bg-white/95 px-4 py-2 text-xs font-semibold text-slate-700 shadow-lg dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-200">
              Del taller a los datos
            </span>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
              El proyecto
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              ¿Qué vamos a crear?
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
              Estamos desarrollando TXIRBIL Planta 4.0: una plataforma web para
              sustituir el papel y las hojas de cálculo por información
              organizada y accesible para cada perfil de la empresa.
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                  <Factory className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold">Digitalizar el trabajo diario</h3>
                  <p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">
                    Registrar partes de producción e incidencias y consultar
                    órdenes de fabricación.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                  <Gauge className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold">Entender el rendimiento de planta</h3>
                  <p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">
                    Reunir indicadores de producción, calidad, entregas y
                    tiempos de parada para apoyar las decisiones.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold">Proteger la información</h3>
                  <p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">
                    Organizar el acceso según el perfil y proteger los datos
                    con autenticación y permisos.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-7 rounded-xl border-l-4 border-orange-400 bg-orange-50 px-4 py-3 text-sm leading-6 text-orange-950 dark:bg-orange-950/30 dark:text-orange-100">
              <strong>Estado del proyecto:</strong> la portada y la estructura
              inicial ya están creadas. Los formularios de planta, los
              indicadores conectados a datos y las funciones de IA son parte
              del trabajo previsto.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40 sm:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600 dark:text-orange-300">
                Sectores
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Piezas que mueven sectores clave
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
              Fabricamos bajo plano para industrias donde la precisión y la
              fiabilidad son esenciales.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {sectors.map((sector) => {
              const Icon = sector.icon;
              return (
                <article
                  key={sector.name}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-200 hover:-translate-y-1 hover:border-transparent hover:bg-white hover:shadow-xl hover:shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900 dark:hover:shadow-black/20"
                >
                  <div
                    className={`mb-7 inline-flex rounded-2xl bg-gradient-to-br p-3 text-white shadow-lg transition-transform group-hover:scale-105 ${sector.color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold">{sector.name}</h3>
                  <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500 dark:text-slate-400">
                    {sector.detail}
                  </p>
                  <div className="mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="maquinas"
        className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-300">
              Medios productivos
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Parque de máquinas
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Capacidad de mecanizado para diferentes geometrías y procesos.
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-xl bg-violet-50 px-4 py-2.5 text-sm font-semibold text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
            <Factory className="h-4 w-4" />
            8 equipos productivos
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 md:hidden">
          {machines.map((machine, index) => (
            <article
              key={machine.code}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white ${
                      index % 3 === 0
                        ? "bg-gradient-to-br from-blue-500 to-cyan-500"
                        : index % 3 === 1
                          ? "bg-gradient-to-br from-violet-500 to-fuchsia-500"
                          : "bg-gradient-to-br from-orange-400 to-rose-500"
                    }`}
                  >
                    <Wrench className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold leading-5">{machine.name}</p>
                    <p className="mt-1 text-xs font-bold tracking-wide text-slate-400">
                      {machine.code}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  Año {machine.year}
                </span>
                <span className="rounded-lg bg-emerald-50 px-2.5 py-1.5 font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                  {numberFormat.format(machine.cost)} €/h
                </span>
                <span className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
                  {machine.shifts} turnos
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead className="bg-gradient-to-r from-blue-50 via-violet-50 to-orange-50 text-xs uppercase tracking-wide text-slate-500 dark:from-slate-800 dark:via-slate-800 dark:to-slate-800 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-4 font-semibold">Código</th>
                  <th className="px-5 py-4 font-semibold">Máquina</th>
                  <th className="px-5 py-4 font-semibold">Año</th>
                  <th className="px-5 py-4 font-semibold">Coste hora</th>
                  <th className="px-5 py-4 font-semibold">Turnos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {machines.map((machine, index) => (
                  <tr
                    key={machine.code}
                    className="transition-colors hover:bg-blue-50/50 dark:hover:bg-slate-800/60"
                  >
                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-bold ${
                          index % 3 === 0
                            ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
                            : index % 3 === 1
                              ? "bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300"
                              : "bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300"
                        }`}
                      >
                        {machine.code}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-800 dark:text-slate-200">
                      {machine.name}
                    </td>
                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400">
                      {machine.year}
                    </td>
                    <td className="px-5 py-4 font-semibold text-emerald-700 dark:text-emerald-300">
                      {numberFormat.format(machine.cost)} €/h
                    </td>
                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400">
                      {machine.shifts}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-rose-500 to-violet-600 p-6 text-white shadow-xl shadow-rose-500/15 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-sm font-semibold text-white/75">TXIRBIL PLANTA 4.0</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              La experiencia de planta, conectada.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
              Accede a las herramientas digitales de producción y calidad de
              TXIRBIL.
            </p>
          </div>
          <Link
            href="/auth/login"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-rose-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-rose-50"
          >
            Acceso a planta
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
