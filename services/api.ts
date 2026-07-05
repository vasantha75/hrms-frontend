const API = "http://127.0.0.1:8000";

export async function getDashboard(token: string) {
  const res = await fetch(`${API}/admin/dashboard`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to load dashboard");
  }

  return res.json();
}