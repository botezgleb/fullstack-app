import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { JSX } from "react";

const PublicRoute = ({ children }: { children: JSX.Element }) => {
    const { isAuth } = useAuth();

    if (isAuth) {
        return <Navigate to='/tasks' replace />
    }

    return children;
}

export default PublicRoute;