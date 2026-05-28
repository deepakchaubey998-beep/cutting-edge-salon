import SiteApp from "@/components/SiteApp";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function BookingPage() {
  return (
    <ProtectedRoute role="customer">
      <SiteApp focus="booking" />
    </ProtectedRoute>
  );
}
