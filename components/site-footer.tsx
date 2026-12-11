import Link from "next/link";
import { ThemeSwitcher } from "@/components/theme-switcher";

export function SiteFooter() {
  return (
    <footer className="mt-auto w-full border-t border-slate-200/80 bg-white/80 dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-5 px-4 py-7 text-center sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          TXIRBIL Mecanizados S.L. · Empresa ficticia con fines educativos
        </p>
        <nav aria-label="Enlaces legales">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
            <li>
              <Link className="transition-colors hover:text-blue-600 dark:hover:text-blue-300" href="/legal/aviso-legal">
                Aviso legal
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-blue-600 dark:hover:text-blue-300" href="/legal/privacidad">
                Privacidad
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-blue-600 dark:hover:text-blue-300" href="/legal/cookies">
                Cookies
              </Link>
            </li>
          </ul>
        </nav>
        <ThemeSwitcher />
      </div>
    </footer>
  );
}
