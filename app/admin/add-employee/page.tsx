"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthGuard from "../../components/AuthGuard";

export default function AddEmployee() {
  const router = useRouter();

  const [employee_id, setEmployeeId] = useState("");
  const [full_name, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [salary, setSalary] = useState("");
  const [address, setAddress] = useState("");

  const saveEmployee = async () => {
    const token = localStorage.getItem("token");

    console.log("TOKEN:", token);

    if (!token) {
      alert("No token found. Please login again.");
      router.push("/login");
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/employees`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            employee_id,
            full_name,
            email,
            phone,
            department,
            designation,
            salary: Number(salary),
            address,
          }),
        }
      );

      const data = await response.json();

      console.log("STATUS:", response.status);
      console.log("RESPONSE:", data);

      if (response.ok) {
        alert("Employee Added Successfully");
        router.push("/admin/employees");
      } else {
        alert(data.detail || JSON.stringify(data));
      }
    } catch (error) {
      console.error("FETCH ERROR:", error);
      alert("Server Error - Check backend");
    }
  };

  return (
    <AuthGuard>
      <div style={{ padding: "20px", maxWidth: "500px" }}>
        <h1>Add Employee</h1>

        <input
          type="text"
          placeholder="Employee ID"
          value={employee_id}
          onChange={(e) => setEmployeeId(e.target.value)}
          style={{ width: "100%", padding: "10px" }}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Full Name"
          value={full_name}
          onChange={(e) => setFullName(e.target.value)}
          style={{ width: "100%", padding: "10px" }}
        />
        <br /><br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "10px" }}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ width: "100%", padding: "10px" }}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          style={{ width: "100%", padding: "10px" }}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Designation"
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
          style={{ width: "100%", padding: "10px" }}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          style={{ width: "100%", padding: "10px" }}
        />
        <br /><br />

        <textarea
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows={4}
          style={{ width: "100%", padding: "10px" }}
        />
        <br /><br />

        <button
          onClick={saveEmployee}
          style={{
            padding: "10px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Add Employee
        </button>
      </div>
    </AuthGuard>
  );
}