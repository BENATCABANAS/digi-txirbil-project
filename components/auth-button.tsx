import Link from "next/link";
import { Button } from "./ui/button";
import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "./logout-button";
import { UserRound } from "lucide-react";

export async function AuthButton() {
  const supabase = await createClient();

  // You can also use getUser() which will be slower.
  const { data } = await supabase.auth.getClaims();

  const user = data?.claims;

  return user ? (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 text-xs text-slate-600 sm:flex dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-white">
          <UserRound className="h-3.5 w-3.5" />
        </span>
        <span className="max-w-[180px] truncate">{user.email}</span>
      </div>
      <LogoutButton />
    </div>
  ) : (
    <div className="flex gap-2">
      <Button asChild size="sm" variant="outline" className="rounded-lg">
        <Link href="/auth/login">Iniciar sesión</Link>
      </Button>
      <Button
        asChild
        size="sm"
        className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/20 hover:from-blue-700 hover:to-violet-700"
      >
        <Link href="/auth/sign-up">Crear cuenta</Link>
      </Button>
    </div>
  );
}
