import { ProtectedSectionPage } from "@/components/protected-section-page";
import { ClipboardList } from "lucide-react";

export default function OrdersPage() {
  return (
    <ProtectedSectionPage
      title="Órdenes de fabricación"
      description="Consulta las órdenes de fabricación, sus plazos y su estado de avance."
      icon={ClipboardList}
      iconClassName="bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300"
    />
  );
}
