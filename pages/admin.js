// pages/admin.js
import ProtectedRoute from "../components/ProtectedRoute";
import AdminPanel from "../components/AdminPanel";
import SiteHeader from "@/components/SiteHeader";

export default function AdminPage() {
  return (
    <ProtectedRoute>
      <SiteHeader />
      <AdminPanel />
    </ProtectedRoute>
  );
}
