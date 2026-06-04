import { DashboardLayout } from "@/app/components/layout/dashboard-layout";
import { InsightsPageContent } from "@/app/components/pages/insights-page";

export default function InsightsPage() {
  return (
    <DashboardLayout headerStatus="connected">
      <InsightsPageContent />
    </DashboardLayout>
  );
}
