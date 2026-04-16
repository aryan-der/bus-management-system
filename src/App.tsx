import { Navigate, Route, Routes } from "react-router-dom";

// Layouts
import AdminRoute from "./routes/admin/route";

// Route constants
import {
  adminChildRoute,
  adminRoute,
  authChildRoute,
  authRoute,
  userChildRoute,
  userRoute,
} from "./const/route";
import Dashboard from "./app/admin/dashboard/Dashboard";
import Employee from "./app/admin/employee/Employee";
import AuthRoute from "./routes/auth/route";
import Signup from "./app/auth/signup/Signup";
import Login from "./app/auth/login/Login";
import ForgotPassword from "./app/auth/forgotPassword/ForgotPassword";
import UserRoute from "./routes/user/route";
import UserDashboard from "./app/user/dashboard/Dashboard";
import UserEmployee from "./app/user/employee/Employee";

export default function App() {
  return (
    <Routes>
      {/* ================= AUTH ================= */}
      <Route path={authRoute.base} element={<AuthRoute />}>
        <Route index element={<Navigate to={authChildRoute.signup} />} />
        <Route path={authChildRoute.login} element={<Login />} />
        <Route path={authChildRoute.signup} element={<Signup />} />
        <Route
          path={authChildRoute.forgotPassword}
          element={<ForgotPassword />}
        />
      </Route>

      {/* ================= ADMIN ================= */}
      <Route path={adminRoute.base} element={<AdminRoute />}>
        {/* default redirect */}
        <Route index element={<Navigate to={adminChildRoute.dashboard} />} />

        <Route path={adminChildRoute.dashboard} element={<Dashboard />} />

        <Route path={adminChildRoute.employee} element={<Employee />} />
      </Route>

      {/* ================= USER ================= */}
      <Route path={userRoute.base} element={<UserRoute />}>
        <Route index element={<Navigate to={userChildRoute.dashboard} />} />
        <Route path={userChildRoute.dashboard} element={<UserDashboard />} />
        <Route path={userChildRoute.employee} element={<UserEmployee />} />
      </Route>

      {/* ================= DEFAULT ================= */}
      <Route path="*" element={<Navigate to={authRoute.login} />} />
    </Routes>
  );
}
