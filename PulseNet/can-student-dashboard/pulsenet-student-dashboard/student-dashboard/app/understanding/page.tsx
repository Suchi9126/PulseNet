import { DashboardLayout } from "@/app/components/layout/dashboard-layout";
import { UnderstandingPageContent } from "@/app/components/pages/understanding-page";

export default function UnderstandingPage() {
  return (
    <DashboardLayout headerStatus="connected">
      <UnderstandingPageContent />
    </DashboardLayout>
  );
}
