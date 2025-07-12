import type { ReactNode } from "react";
import { LinearProgress } from "@mui/material";
import { Navigate, useLocation } from "react-router-dom";
import { useLoggedUserQuery } from "../../services/auth";

type ProtectedRouteProps = {
     children: ReactNode;
     redirectTo?: string;
     allowedRoles?: ("instructor" | "student")[];
};

const ProtectedRoute = ({ children, allowedRoles = [], redirectTo = "/quizzes" }: ProtectedRouteProps) => {
     const location = useLocation();
     const { data: loggedUser, isError, isLoading } = useLoggedUserQuery(undefined);

     if (isLoading) return <LinearProgress />;

     if (isError || !loggedUser) return <Navigate to="/login" state={{ from: location }} replace />;

     if (allowedRoles.length > 0) {
          const hasRequiredRole = allowedRoles.includes(loggedUser.role);
          if (!hasRequiredRole) return <Navigate to={redirectTo} replace />;
     }

     return <>{children}</>;
};

export default ProtectedRoute;
