import type { LucideIcon } from "lucide-react";

type ProtectedSectionPageProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  iconClassName: string;
};

export function ProtectedSectionPage({
  title,
  description,
  icon: Icon,
  iconClassName,
}: ProtectedSectionPageProps) {
  return (
    <section className="flex min-h-[280px] flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-950">
      <div>
        <div className="mb-5 flex items-center gap-3">
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClassName}`}
          >
            <Icon aria-hidden="true" className="h-5 w-5" />
          </span>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
            TXIRBIL Planta 4.0
          </p>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-300">
          {description}
        </p>
      </div>
      <div className="flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        Sección en preparación
      </div>
    </section>
  );
}
