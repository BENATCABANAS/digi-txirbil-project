"use client";

import {
  Activity,
  Bot,
  ClipboardList,
  Factory,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  { href: "/protected", label: "Panel de control", icon: Activity },
  { href: "/protected/ordenes", label: "Órdenes de fabricación", icon: ClipboardList },
  { href: "/protected/planta", label: "Partes e incidencias", icon: Factory },
  { href: "/protected/calidad", label: "Calidad", icon: ShieldCheck },
  { href: "/protected/asistente", label: "Asistente IA", icon: Bot },
];

export function ProtectedNavigation() {
  const pathname = usePathname();

  return (
    <div className="w-full border-b border-slate-200/80 bg-white/80 dark:border-slate-800 dark:bg-slate-950/80">
      <nav
        aria-label="Navegación de planta"
        className="mx-auto flex w-full max-w-[1440px] gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8"
      >
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/protected" &&
              pathname.startsWith(`${item.href}/`));

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/15"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              }`}
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
