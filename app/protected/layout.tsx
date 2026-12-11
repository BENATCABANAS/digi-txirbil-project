import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProtectedNavigation } from "@/components/protected-navigation";

// Todo lo que esté dentro de /protected exige haber iniciado sesión
// (lo controla proxy.ts + lib/supabase/proxy.ts).
export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen flex flex-col bg-[#f4f6f8] dark:bg-[#101417]">
      <SiteHeader />
      <ProtectedNavigation />
      <div className="flex-1 w-full max-w-[1440px] self-center px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {children}
      </div>
      <SiteFooter />
    </main>
  );
}
