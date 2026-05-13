import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Login from "../pages/auth/Login";
import DashboardAdmin from "../pages/admin/DashboardAdmin";
import DashboardUser from "../pages/user/DashboardUser";

export default function AppRouter() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta pública */}
        <Route path="/login" element={<Login />} />

        {/* Rutas Protegidas / Lógica de redirección */}
        <Route
          path="/"
          element={
            !user ? (
              <Navigate to="/login" />
            ) : user.role === "admin" ? (
              <DashboardAdmin />
            ) : (
              <DashboardUser />
            )
          }
        />

        {/* MODO DESARROLLO:/}
        {/* diseño */}
        <Route path="/dev/admin" element={<DashboardAdmin />} />
        <Route path="/dev/user" element={<DashboardUser />} />

        {/*mucho ojo */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}