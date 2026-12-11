import { ProtectedSectionPage } from "@/components/protected-section-page";
import { ShieldCheck } from "lucide-react";

export default function CalidadPage() {
  return (
    <ProtectedSectionPage
      title="Calidad"
      description="Consulta las inspecciones, los rechazos y el seguimiento de calidad."
      icon={ShieldCheck}
      iconClassName="bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
    />
  );
}
