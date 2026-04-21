import { useEffect, useState } from "react";
import { getStudentAttendance } from "../services/api";

function ViewAttendance({ user, setMessage }) {
  const [attendance, setAttendance] = useState([]);
  const [fetchId, setFetchId] = useState(user.studentId || "");

  const fetchRecords = async () => {
    if (!fetchId) {
      setMessage("Please provide a student ID to view attendance.");
      return;
    }
    const token = localStorage.getItem("attendance_token");
    const result = await getStudentAttendance(fetchId, token);
    if (result.success) {
      setAttendance(result.records);
      setMessage("Attendance loaded from blockchain-backed storage.");
    } else {
      setMessage(result.message);
    }
  };

  useEffect(() => {
    if (user.role === "student" && user.studentId) {
      fetchRecords();
    }
  }, [user]);

  return (
    <div className="card">
      <h3>View attendance records</h3>
      <div className="section-grid" style={{ alignItems: "end", marginBottom: "1rem" }}>
        <div className="input-group">
          <label>Student ID</label>
          <input value={fetchId} onChange={(e) => setFetchId(e.target.value)} placeholder="STU1001" />
        </div>
        <button className="btn btn-primary" onClick={fetchRecords}>
          Load Records
        </button>
      </div>

      {attendance.length === 0 ? (
        <p>No attendance records found yet.</p>
      ) : (
        <ul className="record-list">
          {attendance.map((record, index) => (
            <li key={index} className="record-item">
              <div>
                <strong>Subject:</strong> {record.subject}
              </div>
              <div>
                <strong>Status:</strong> {record.status}
              </div>
              <div>
                <strong>Date:</strong> {new Date(record.timestamp).toLocaleString()}
              </div>
              <div>
                <strong>Hash:</strong> {record.recordHash}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ViewAttendance;
