import { Navigate, useLocation } from "react-router-dom";
import { useLoggedUserQuery } from "../../services/auth";
import { LinearProgress } from "@mui/material";
import { useEffect, useState } from "react";

const AUTH_PAGES = ["/login", "/register", "/forgot-password", "/reset-password", "/verify-email"];

const AuthRedirect = ({ children }: { children: React.ReactNode }) => {
     const location = useLocation();
     const { data: loggedUser, isLoading, isError } = useLoggedUserQuery(undefined);
     const [shouldRedirect, setShouldRedirect] = useState(false);
     const [redirectPath, setRedirectPath] = useState("");

     useEffect(() => {
          if (!isLoading && loggedUser) {
               // Get the previous path from location state
               const fromPath = location.state?.from?.pathname;

               // Determine if we're coming from an auth page or should use default
               const shouldUseDefaultRedirect = !fromPath || AUTH_PAGES.includes(fromPath) || fromPath === location.pathname;

               const targetPath = shouldUseDefaultRedirect ? "/quizzes" : fromPath;

               setRedirectPath(targetPath);
               setShouldRedirect(true);
          }
     }, [isLoading, loggedUser, location.state, location.pathname]);

     if (isLoading) return <LinearProgress />;

     if (isError) {
          return <>{children}</>;
     }

     if (shouldRedirect && redirectPath) {
          return <Navigate to={redirectPath} replace />;
     }

     return <>{children}</>;
};

export default AuthRedirect;
