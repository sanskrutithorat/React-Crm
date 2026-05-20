import { Navigate, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";

export default function RequireAuth({ children }: any) {
  const { auth } = useAuth();
  const location = useLocation();

  return auth?.accessToken ? (
    children
  ) : (
    <Navigate to="/auth/login" state={{ from: location }} replace />
  );
}