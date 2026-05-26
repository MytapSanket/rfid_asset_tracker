import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { AppProvider } from "./context/AppContext";
import LoginPage from "./pages/LoginPage";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ScanPage from "./pages/ScanPage";
import AssetsPage from "./pages/AssetsPage";
import TagsPage from "./pages/TagsPage";
import LogsPage from "./pages/LogsPage";
import { ReadersPage, UsersPage } from "./pages/OtherPages";

function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== "admin") return <Navigate to="/scan" replace />;
  return children;
}

function AppRoutes() {
  const { user } = useAuth();
  const initialRoute = user?.role === "staff" ? "/scan" : "/dashboard";
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to={initialRoute} /> : <LoginPage />} />
      <Route path="/" element={<ProtectedRoute><AppProvider><Layout /></AppProvider></ProtectedRoute>}>
        <Route index element={<Navigate to={initialRoute} />} />
        <Route path="dashboard" element={<ProtectedRoute adminOnly><Dashboard /></ProtectedRoute>} />
        <Route path="scan" element={<ScanPage />} />
        <Route path="assets" element={<AssetsPage />} />
        <Route path="tags" element={<TagsPage />} />
        <Route path="logs" element={<ProtectedRoute adminOnly><LogsPage /></ProtectedRoute>} />
        <Route path="readers" element={<ProtectedRoute adminOnly><ReadersPage /></ProtectedRoute>} />
        <Route path="users" element={<ProtectedRoute adminOnly><UsersPage /></ProtectedRoute>} />
      </Route>
      <Route path="*" element={<Navigate to={initialRoute} />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
