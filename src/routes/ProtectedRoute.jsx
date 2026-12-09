
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Wait for Supabase to check the session
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101713]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#304237] border-t-[#43D17D]" />

          <p className="mt-4 text-sm text-gray-400">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  // Redirect guests to login
  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}
