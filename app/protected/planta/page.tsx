import { ProtectedSectionPage } from "@/components/protected-section-page";
import { Factory } from "lucide-react";

export default function PlantaPage() {
  return (
    <ProtectedSectionPage
      title="Partes e incidencias"
      description="Registra y consulta los partes de producción e incidencias de cada turno."
      icon={Factory}
      iconClassName="bg-orange-50 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300"
    />
  );
}
