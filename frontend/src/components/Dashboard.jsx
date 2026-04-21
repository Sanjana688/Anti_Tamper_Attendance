import { useState } from "react";
import MarkAttendance from "./MarkAttendance";
import ViewAttendance from "./ViewAttendance";

function Dashboard({ user, onLogout, setMessage }) {
  const [activePage, setActivePage] = useState("view");

  const nav = [
    { key: "view", label: "View Attendance" },
    { key: "mark", label: "Mark Attendance", roles: ["faculty", "admin"] }
  ];

  return (
    <div className="panel">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
        <div>
          <h2>Welcome, {user.name}</h2>
          <p>Role: {user.role.toUpperCase()}</p>
          {user.studentId && <p>Student ID: {user.studentId}</p>}
        </div>
      </div>

      <div className="section-grid" style={{ marginTop: "1.5rem" }}>
        {(nav || []).map((item) => {
          if (item.roles && !item.roles.includes(user.role)) return null;
          return (
            <button
              key={item.key}
              className={`btn ${activePage === item.key ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setActivePage(item.key)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: "1.5rem" }}>
        {activePage === "mark" && <MarkAttendance user={user} setMessage={setMessage} />}
        {activePage === "view" && <ViewAttendance user={user} setMessage={setMessage} />}
      </div>
    </div>
  );
}

export default Dashboard;
