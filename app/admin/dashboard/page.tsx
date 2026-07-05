"use client";

import { useEffect, useState } from "react";
import AuthGuard from "../../components/AuthGuard";

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/admin/dashboard`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const json = await res.json();
    setData(json.dashboard);
  };

  const Card = ({ title, value }: any) => (
    <div
      style={{
        background: "white",
        padding: 20,
        borderRadius: 12,
        width: "23%",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h4 style={{ marginBottom: 10, color: "#666" }}>{title}</h4>
      <h2>{value}</h2>
    </div>
  );

  return (
    <AuthGuard>
      <div style={{ padding: 20 }}>
        <h1>Admin Dashboard</h1>

        {!data ? (
          <p>Loading...</p>
        ) : (
          <div
            style={{
              display: "flex",
              gap: 15,
              flexWrap: "wrap",
              marginTop: 20,
            }}
          >
            <Card title="Total Employees" value={data.total_employees} />
            <Card title="Present Today" value={data.present_today} />
            <Card title="Pending Leaves" value={data.pending_leaves} />
            <Card title="Total Payroll" value={`₹${data.total_payroll}`} />
          </div>
        )}
      </div>
    </AuthGuard>
  );
}