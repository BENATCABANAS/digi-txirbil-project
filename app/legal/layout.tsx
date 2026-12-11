import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <SiteHeader />
      <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {children}
      </div>
      <SiteFooter />
    </main>
  );
}
