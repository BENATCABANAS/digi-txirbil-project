import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";

export function SiteHeader() {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 font-semibold">
          <span className="grid h-9 w-9 grid-cols-2 gap-[3px] rounded-lg bg-slate-950 p-2 dark:bg-white">
            <span className="rounded-sm bg-orange-500" />
            <span className="rounded-sm bg-white dark:bg-slate-950" />
            <span className="rounded-sm bg-white dark:bg-slate-950" />
            <span className="rounded-sm bg-blue-500" />
          </span>
          <span className="text-slate-950 dark:text-white">
            TXIRBIL <span className="font-normal text-slate-400">Planta 4.0</span>
          </span>
        </Link>
        {!hasEnvVars ? (
          <EnvVarWarning />
        ) : (
          <Suspense>
            <AuthButton />
          </Suspense>
        )}
      </div>
    </nav>
  );
}
