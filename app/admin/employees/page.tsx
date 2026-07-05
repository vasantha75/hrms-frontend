"use client";

import { useEffect, useState } from "react";
import AuthGuard from "../../components/AuthGuard";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/employees`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    if (Array.isArray(data)) {
      setEmployees(data);
    } else {
      setEmployees([]);
    }
  };

  // UPDATE EMPLOYEE
  const updateEmployee = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/employees/${editing.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editing),
      }
    );

    const data = await res.json();

    if (res.ok) {
      alert("Employee Updated Successfully");
      setEditing(null);
      loadEmployees();
    } else {
      alert(data?.detail || "Update failed");
    }
  };

  // DELETE EMPLOYEE
  const deleteEmployee = async (id: number) => {
    const confirmDelete = confirm("Are you sure you want to delete?");

    if (!confirmDelete) return;

    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/employees/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    if (res.ok) {
      alert("Employee Deleted Successfully");
      loadEmployees();
    } else {
      alert(data?.detail || "Delete failed");
    }
  };

  return (
    <AuthGuard>
      <div style={{ background: "white", padding: 20, borderRadius: 10 }}>
        <h1>Employees</h1>

        {/* TABLE */}
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: 10, background: "#f0f0f0" }}>ID</th>
              <th style={{ textAlign: "left", padding: 10, background: "#f0f0f0" }}>Employee ID</th>
              <th style={{ textAlign: "left", padding: 10, background: "#f0f0f0" }}>Name</th>
              <th style={{ textAlign: "left", padding: 10, background: "#f0f0f0" }}>Email</th>
              <th style={{ textAlign: "left", padding: 10, background: "#f0f0f0" }}>Department</th>
              <th style={{ textAlign: "left", padding: 10, background: "#f0f0f0" }}>Designation</th>
              <th style={{ textAlign: "left", padding: 10, background: "#f0f0f0" }}>Salary</th>
              <th style={{ textAlign: "left", padding: 10, background: "#f0f0f0" }}>Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td style={{ padding: 10, borderBottom: "1px solid #eee" }}>{emp.id}</td>
                <td style={{ padding: 10, borderBottom: "1px solid #eee" }}>{emp.employee_id}</td>
                <td style={{ padding: 10, borderBottom: "1px solid #eee" }}>{emp.full_name}</td>
                <td style={{ padding: 10, borderBottom: "1px solid #eee" }}>{emp.email}</td>
                <td style={{ padding: 10, borderBottom: "1px solid #eee" }}>{emp.department}</td>
                <td style={{ padding: 10, borderBottom: "1px solid #eee" }}>{emp.designation}</td>
                <td style={{ padding: 10, borderBottom: "1px solid #eee" }}>₹{emp.salary}</td>

                <td style={{ padding: 10, borderBottom: "1px solid #eee" }}>
                  <button onClick={() => setEditing(emp)}>Edit</button>

                  <button
                    style={{ marginLeft: 10, color: "red" }}
                    onClick={() => deleteEmployee(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* EDIT FORM */}
        {editing && (
          <div style={{ marginTop: 20, padding: 15, border: "1px solid black" }}>
            <h3>Edit Employee</h3>

            <input
              value={editing.full_name}
              onChange={(e) =>
                setEditing({ ...editing, full_name: e.target.value })
              }
            />
            <br /><br />

            <input
              value={editing.email}
              onChange={(e) =>
                setEditing({ ...editing, email: e.target.value })
              }
            />
            <br /><br />

            <input
              value={editing.department}
              onChange={(e) =>
                setEditing({ ...editing, department: e.target.value })
              }
            />
            <br /><br />

            <input
              value={editing.designation}
              onChange={(e) =>
                setEditing({ ...editing, designation: e.target.value })
              }
            />
            <br /><br />

            <input
              type="number"
              value={editing.salary}
              onChange={(e) =>
                setEditing({ ...editing, salary: e.target.value })
              }
            />
            <br /><br />

            <button onClick={updateEmployee}>Save</button>
            <button onClick={() => setEditing(null)} style={{ marginLeft: 10 }}>
              Cancel
            </button>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}