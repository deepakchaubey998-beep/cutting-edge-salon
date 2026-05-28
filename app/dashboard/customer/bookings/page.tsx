import SiteApp from "@/components/SiteApp";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function CustomerBookingsPage() {
  return (
    <ProtectedRoute role="customer">
      <SiteApp focus="customer" />
    </ProtectedRoute>
  );
}
