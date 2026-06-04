import { DashboardLayout } from "@/app/components/layout/dashboard-layout";
import { SettingsPageContent } from "@/app/components/pages/settings-page";

export default function SettingsPage() {
  return (
    <DashboardLayout headerStatus="idle">
      <SettingsPageContent />
    </DashboardLayout>
  );
}
