import { Navigate } from "react-router";
import useAuth from "../hooks/useAuth";

function CheckForAuth({ children }: any) {
  const { auth } = useAuth();

  return auth?.accessToken ? (
    <Navigate to="/" replace />
  ) : (
    children
  );
}

export default CheckForAuth;