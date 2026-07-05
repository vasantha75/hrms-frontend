"use client";

import { useEffect, useState } from "react";
import AuthGuard from "../../components/AuthGuard";

export default function AdminLeaves() {
  const [leaves, setLeaves] = useState<any[]>([]);

  useEffect(() => {
    loadLeaves();
  }, []);

  const loadLeaves = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/leaves`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    if (Array.isArray(data)) {
      setLeaves(data);
    } else {
      alert(data.detail || "Failed to load leaves");
    }
  };

  const updateLeave = async (id: number, action: "approve" | "reject") => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/leave/${id}/${action}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    alert(data.message || data.detail);

    loadLeaves();
  };

  return (
    <AuthGuard>
      <div style={{ padding: 20 }}>
        <h1>Leave Management</h1>

        <table border={1} cellPadding={10}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Employee ID</th>
              <th>Type</th>
              <th>Start</th>
              <th>End</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.id}</td>
                <td>{leave.employee_id}</td>
                <td>{leave.leave_type}</td>
                <td>{leave.start_date}</td>
                <td>{leave.end_date}</td>
                <td>{leave.status}</td>
                <td>
                  <button
                    onClick={() => updateLeave(leave.id, "approve")}
                  >
                    Approve
                  </button>

                  <button
                    style={{ marginLeft: 10 }}
                    onClick={() => updateLeave(leave.id, "reject")}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AuthGuard>
  );
}