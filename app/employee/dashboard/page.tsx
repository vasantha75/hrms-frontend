"use client";

import { useEffect, useState } from "react";
import AuthGuard from "../../components/AuthGuard";

export default function EmployeeDashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [payroll, setPayroll] = useState<any>(null);
  const [leaves, setLeaves] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      console.error("No token found");
      return;
    }

    try {
      // ================= PROFILE =================
      const profileRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/me`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const profileData = await profileRes.json();
      setProfile(profileData);

      // ================= PAYROLL =================
      const payrollRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/my/payroll`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const payrollData = await payrollRes.json();
      setPayroll(payrollData);

      // ================= LEAVES (FIXED) =================
      const leaveRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/leave`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const leaveData = await leaveRes.json();

      console.log("LEAVES API RESPONSE:", leaveData);

      if (Array.isArray(leaveData)) {
        setLeaves(leaveData);
      } else {
        setLeaves([]);
      }

    } catch (err) {
      console.error("Error loading employee dashboard:", err);
    }
  };

  return (
    <AuthGuard>
      <div style={{ padding: 20 }}>
        <h1>Employee Dashboard</h1>

        {/* PROFILE */}
        <h2>Profile</h2>
        {profile && (
          <div>
            <p><b>Name:</b> {profile.full_name}</p>
            <p><b>Email:</b> {profile.email}</p>
            <p><b>Role:</b> {profile.role}</p>
          </div>
        )}

        <hr />

        {/* PAYROLL */}
        <h2>My Payroll</h2>
        {payroll && (
          <div>
            <p><b>Salary:</b> ₹{payroll.salary}</p>
            <p><b>Attendance Days:</b> {payroll.attendance_days}</p>
            <p><b>Approved Leaves:</b> {payroll.approved_leaves}</p>
            <p><b>Deduction:</b> ₹{payroll.deduction}</p>
            <p><b>Final Salary:</b> ₹{payroll.final_salary}</p>
          </div>
        )}

        <hr />

        {/* LEAVES */}
        <h2>My Leaves</h2>

        <table border={1} cellPadding={10}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Type</th>
              <th>Start</th>
              <th>End</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {leaves.length > 0 ? (
              leaves.map((l: any) => (
                <tr key={l.id}>
                  <td>{l.id}</td>
                  <td>{l.leave_type}</td>
                  <td>{l.start_date}</td>
                  <td>{l.end_date}</td>
                  <td>{l.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5}>No leaves found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AuthGuard>
  );
}