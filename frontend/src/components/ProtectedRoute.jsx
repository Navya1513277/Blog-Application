import { Navigate, useLocation } from "react-router-dom";

import { getCurrentUser } from "../services/api";

export default function ProtectedRoute({
  children,
}) {
  const location = useLocation();
  const user = getCurrentUser();

  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{
          from: location.pathname,
          message:
            "Please login to continue",
        }}
        replace
      />
    );
  }

  return children;
}