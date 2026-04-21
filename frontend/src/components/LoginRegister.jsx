import { useState } from "react";
import { loginUser, registerUser } from "../services/api";

function LoginRegister({ onLogin, setMessage }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [studentId, setStudentId] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = { name, email, password, role, studentId };

    const result = isRegister
      ? await registerUser(payload)
      : await loginUser({ email, password });

    if (result.success) {
      onLogin(result.data);
      setMessage(isRegister ? "Registration successful" : "Login successful");
    } else {
      setMessage(result.message);
    }
  };

  return (
    <div className="panel">
      <h2>{isRegister ? "Register as a user" : "Login to continue"}</h2>
      <form className="section-grid" onSubmit={handleSubmit}>
        {isRegister && (
          <div className="input-group">
            <label>Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
          </div>
        )}
        <div className="input-group">
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="user@domain.com" />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Choose a strong password" />
        </div>
        {isRegister && (
          <div className="input-group">
            <label>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        )}
        {isRegister && (
          <div className="input-group">
            <label>Student ID</label>
            <input value={studentId} onChange={(e) => setStudentId(e.target.value)} placeholder="STU1001" />
          </div>
        )}

        <div className="section-grid" style={{ gridColumn: "span 2" }}>
          <button className="btn btn-primary" type="submit">
            {isRegister ? "Create account" : "Login"}
          </button>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setMessage("");
            }}
          >
            {isRegister ? "Already have an account? Login" : "New user? Register"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default LoginRegister;
