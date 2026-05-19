import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode"

function ProtectedRoute({ children, requiredRole }) {

    const token = localStorage.getItem("token");

    if (!token) return <Navigate to="/" replace />;  

    try {
        const decoded = jwtDecode(token);

        if (decoded.exp * 1000 < Date.now()) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");  
            return <Navigate to="/" replace />;
        }

        if (requiredRole && decoded.role !== requiredRole) {
            return <Navigate to="/" replace />;
        }

    } catch {
        localStorage.removeItem("token");  
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;