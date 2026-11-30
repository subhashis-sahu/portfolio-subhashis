import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const verifyAdmin = async () => {
      const token = localStorage.getItem("adminToken");

      console.log("Token:", token);

      if (!token) {
        setIsAuthenticated(false);
        return;
      }

      setIsAuthenticated(true);
      navigate("/admin/dashboard");
    };

    verifyAdmin();
  }, []);

  if (isAuthenticated === null) {
    return <h2>Verifying Admin...</h2>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
