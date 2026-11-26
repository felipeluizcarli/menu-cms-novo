
import { Navigate, Outlet } from "react-router-dom";

import { getUserRole } from "./auth";
import type { UserRole } from "./auth";

interface ProtectedRouteProps {
  role: UserRole;
}

export function ProtectedRoute({
  role,
}: ProtectedRouteProps) {
  const userRole = getUserRole();

  if (userRole !== role) {
    return <Navigate to={`/login?role=${role}`} replace />;
  }

  return <Outlet />;
}
