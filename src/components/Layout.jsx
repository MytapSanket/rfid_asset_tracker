import Sidebar from "./Sidebar";
import { useApp } from "../context/AppContext";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const { notification } = useApp();
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        {notification && (
          <div className={`toast-notification ${notification.type}`}>
            {notification.type === "success" ? "✓" : "⚠"} {notification.msg}
          </div>
        )}
        <Outlet />
      </main>
    </div>
  );
}
