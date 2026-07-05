"use client";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isActive = (path: string) =>
    pathname === path ? true : false;

  const linkStyle = (path: string) => ({
    padding: "10px",
    borderRadius: "6px",
    textDecoration: "none",
    color: "#fff",
    background: isActive(path) ? "#2563eb" : "transparent",
    fontWeight: isActive(path) ? "bold" : "normal",
  });

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* SIDEBAR */}
      <div
        style={{
          width: "220px",
          background: "#111827",
          color: "#fff",
          padding: "20px",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>HRMS Admin</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Link href="/admin/dashboard" style={linkStyle("/admin/dashboard")}>
            Dashboard
          </Link>

          <Link href="/admin/employees" style={linkStyle("/admin/employees")}>
            Employees
          </Link>

          <Link href="/admin/leaves" style={linkStyle("/admin/leaves")}>
            Leaves
          </Link>

          <Link href="/admin/attendance" style={linkStyle("/admin/attendance")}>
            Attendance
          </Link>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          style={{
            marginTop: 20,
            background: "red",
            color: "white",
            padding: "8px",
            border: "none",
            cursor: "pointer",
            width: "100%",
            borderRadius: "6px",
          }}
        >
          Logout
        </button>
      </div>

      {/* MAIN AREA */}
      <div style={{ flex: 1, padding: "20px", background: "#f3f4f6" }}>
        {children}
      </div>

      {/* ✅ TOAST CONTAINER (IMPORTANT) */}
      <ToastContainer position="top-right" />
    </div>
  );
}