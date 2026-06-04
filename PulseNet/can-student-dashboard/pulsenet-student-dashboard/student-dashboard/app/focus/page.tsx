import { DashboardLayout } from "@/app/components/layout/dashboard-layout";
import { FocusPageContent } from "@/app/components/pages/focus-page";

export default function FocusPage() {
  return (
    <DashboardLayout headerStatus="analyzing">
      <FocusPageContent />
    </DashboardLayout>
  );
}
