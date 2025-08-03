// src/components/PrivateRoute.jsx
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const access = localStorage.getItem("access");
  return access ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
