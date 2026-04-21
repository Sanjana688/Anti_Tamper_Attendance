import { useEffect, useState } from "react";
import LoginRegister from "./components/LoginRegister";
import Dashboard from "./components/Dashboard";
import { getCurrentUser } from "./services/api";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("attendance_token");
    if (token) {
      getCurrentUser(token).then((result) => {
        if (result.success) {
          setUser(result.user);
          setPage("dashboard");
        } else {
          localStorage.removeItem("attendance_token");
        }
      });
    }
  }, []);

  const handleLogin = (payload) => {
    setUser(payload.user);
    localStorage.setItem("attendance_token", payload.token);
    setPage("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("attendance_token");
    setPage("login");
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Anti-Tamper Attendance System</h1>
          <p>Blockchain-backed attendance with admin, faculty, and student access.</p>
        </div>
        {user && (
          <button className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        )}
      </header>

      <main className="app-main">
        {page === "login" && !user && (
          <LoginRegister onLogin={handleLogin} setMessage={setMessage} />
        )}
        {page === "dashboard" && user && (
          <Dashboard user={user} onLogout={handleLogout} setMessage={setMessage} />
        )}
      </main>

      <footer className="app-footer">
        <small>Developed for final-year B.Tech project demonstration.</small>
      </footer>

      {message && <div className="toast">{message}</div>}
    </div>
  );
}

export default App;
