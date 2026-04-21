import { useState } from "react";
import { markAttendanceOnChain } from "../services/ethereum";

function MarkAttendance({ user, setMessage }) {
  const [studentId, setStudentId] = useState("");
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState("PRESENT");
  const [txHash, setTxHash] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const recordHash = await markAttendanceOnChain({
      studentId: studentId || user.studentId,
      subject,
      status
    });

    if (typeof recordHash === "string" && recordHash.startsWith("0x")) {
      setTxHash(recordHash);
      setMessage("Transaction successful. Attendance recorded on-chain.");
    } else {
      setMessage(recordHash || "Attendance marking failed");
    }
  };

  return (
    <div className="card">
      <h3>Mark attendance from MetaMask</h3>
      <form className="section-grid" onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Student ID</label>
          <input
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder={user.studentId || "Enter student ID"}
          />
        </div>
        <div className="input-group">
          <label>Subject</label>
          <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Blockchain" />
        </div>
        <div className="input-group">
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="PRESENT">Present</option>
            <option value="ABSENT">Absent</option>
          </select>
        </div>
        <div className="section-grid" style={{ gridColumn: "span 2" }}>
          <button type="submit" className="btn btn-primary">
            Send transaction with MetaMask
          </button>
        </div>
      </form>

      {txHash && (
        <div style={{ marginTop: "1rem" }}>
          <strong>Transaction Hash:</strong>
          <p>{txHash}</p>
        </div>
      )}
    </div>
  );
}

export default MarkAttendance;
