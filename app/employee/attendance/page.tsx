"use client";

import { useState } from "react";

export default function AttendancePage() {
  const [loading, setLoading] = useState(false);

  const markAttendance = async (type: "checkin" | "checkout") => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login again.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/attendance/${type}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert(data.message || `${type} successful`);
      } else {
        alert(data.detail || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      alert("Server Error");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Attendance</h1>

      <button
        onClick={() => markAttendance("checkin")}
        disabled={loading}
        style={{ marginRight: 15 }}
      >
        Check In
      </button>

      <button
        onClick={() => markAttendance("checkout")}
        disabled={loading}
      >
        Check Out
      </button>
    </div>
  );
}