"use client";

import { useState } from "react";

export default function ApplyLeave() {
  const [leave_type, setType] = useState("");
  const [start_date, setStart] = useState("");
  const [end_date, setEnd] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const submitLeave = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Session expired. Please login again.");
      return;
    }

    // VALIDATION
    if (!leave_type || !start_date || !end_date || !reason) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/leave/apply`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            leave_type,
            start_date,
            end_date,
            reason,
          }),
        }
      );

      const data = await res.json();
      console.log("RESPONSE:", data);

      if (res.ok) {
        alert("Leave Applied Successfully");

        // CLEAR FORM AFTER SUCCESS
        setType("");
        setStart("");
        setEnd("");
        setReason("");
      } else {
        alert(data?.detail || "Something went wrong");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Apply Leave</h1>

      <input
        placeholder="Leave Type"
        value={leave_type}
        onChange={(e) => setType(e.target.value)}
      />
      <br /><br />

      <input
        type="date"
        value={start_date}
        onChange={(e) => setStart(e.target.value)}
      />
      <br /><br />

      <input
        type="date"
        value={end_date}
        onChange={(e) => setEnd(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />
      <br /><br />

      <button onClick={submitLeave} disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>
    </div>
  );
}