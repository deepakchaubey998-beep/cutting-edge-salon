import SiteApp from "@/components/SiteApp";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminAnalyticsPage() {
  return (
    <ProtectedRoute role="admin">
      <SiteApp focus="admin" />
    </ProtectedRoute>
  );
}
