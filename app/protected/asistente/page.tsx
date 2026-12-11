import { ProtectedSectionPage } from "@/components/protected-section-page";
import { Bot } from "lucide-react";

export default function AsistentePage() {
  return (
    <ProtectedSectionPage
      title="Asistente IA"
      description="Consulta análisis asistidos por IA sobre los datos de producción de la planta."
      icon={Bot}
      iconClassName="bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"
    />
  );
}
