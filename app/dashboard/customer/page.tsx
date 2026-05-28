import SiteApp from "@/components/SiteApp";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function CustomerDashboardPage() {
  return (
    <ProtectedRoute role="customer">
      <SiteApp focus="customer" />
    </ProtectedRoute>
  );
}
