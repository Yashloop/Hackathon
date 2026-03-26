import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { isAuthenticated, getRole } from "./api/authApi";
import "./App.css";

// Component to handle root redirect based on auth status
const RootRedirect = () => {
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    // Validate token with backend
    const validateToken = async () => {
      const authenticated = isAuthenticated();
      if (authenticated) {
        try {
          // Try to validate token with backend
          const token = localStorage.getItem("token");
          const response = await fetch("http://localhost:8080/api/auth/me", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          if (response.ok) {
            setIsAuth(true);
          } else {
            // Token is invalid
            localStorage.removeItem("token");
            localStorage.removeItem("role");
            setIsAuth(false);
          }
        } catch (error) {
          // Backend error, clear auth
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          setIsAuth(false);
        }
      }
      setLoading(false);
    };

    validateToken();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        Loading...
      </div>
    );
  }

  if (isAuth) {
    const role = getRole();
    if (role === "ADMIN") {
      return <Navigate to="/admin" replace />;
    }
    return <Navigate to="/user" replace />;
  }

  return <Login />;
};

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          {/* Login Route */}
          <Route path="/" element={<RootRedirect />} />

          {/* Admin Dashboard - Only ADMIN can access */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* User Dashboard - Only USER can access */}
          <Route
            path="/user"
            element={
              <ProtectedRoute allowedRoles={["USER"]}>
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
