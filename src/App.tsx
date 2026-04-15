import { Routes, Route, Navigate } from "react-router-dom"

// Layouts
import AdminRoute from "./routes/admin/route"

// Route constants
import {
  authRoute,
  adminRoute,
  adminChildRoute,
} from "./const/route"
import Dashboard from "./app/admin/dashboard/Dashboard"
import Employee from "./app/admin/employee/Employee"

export default function App() {
  return (
    <Routes>

      {/* ================= ADMIN ================= */}
      <Route path={adminRoute.base} element={<AdminRoute />}>
        {/* default redirect */}
        <Route index element={<Navigate to={adminChildRoute.dashboard} />} />

        <Route path={adminChildRoute.dashboard} element={<Dashboard />} />

        <Route path={adminChildRoute.employee} element={<Employee />} />
      </Route>

      {/* ================= DEFAULT ================= */}
      <Route path="*" element={<Navigate to={authRoute.login} />} />
    </Routes>
  )
}
