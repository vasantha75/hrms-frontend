"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HRDashboard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    }
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>HR Dashboard</h1>
    </div>
  );
}