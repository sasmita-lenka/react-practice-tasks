import Dashboard from "./Dashboard";
import AdminPanel from "./AdminPanel";

export default function UserGateway() {
  const user = {
    name: "Alex",
    role: "admin",
    // status: "suspended",
        status: "active",

  };

  // Condition 1: Suspended user
  if (user.status === "suspended") {
    return <h3>User suspended, ⚠️ Contact Support</h3>;
  }

  // Condition 2: Admin user
  if (user.role === "admin") {
    return <AdminPanel />;
  }

  // Default: Normal user
  return <Dashboard />;
}