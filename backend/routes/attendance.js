const express = require("express");
const router = express.Router();
const { contract } = require("../utils/contract");
const { authMiddleware, requireRole } = require("../utils/auth");

router.post("/mark", authMiddleware, requireRole("faculty", "admin"), async (req, res) => {
  try {
    const { studentId, subject, status, recordHash } = req.body;

    if (!studentId || !subject || !status || !recordHash) {
      return res.status(400).json({ message: "Missing attendance fields" });
    }

    const tx = await contract.markAttendance(studentId, subject, status, recordHash);
    const receipt = await tx.wait();

    return res.json({
      message: "Attendance marked on-chain",
      transactionHash: receipt.transactionHash
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Blockchain transaction failed" });
  }
});

router.get("/student/:studentId", authMiddleware, requireRole("student", "faculty", "admin"), async (req, res) => {
  try {
    const studentId = req.params.studentId;
    const result = await contract.getAttendanceByStudent(studentId);

    const [studentIds, subjects, timestamps, statuses, hashes] = result;
    const records = studentIds.map((student, index) => ({
      studentId: student,
      subject: subjects[index],
      timestamp: Number(timestamps[index]) * 1000,
      status: statuses[index],
      recordHash: hashes[index]
    }));

    return res.json({ records });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to read blockchain records" });
  }
});

router.get("/verify/:studentId/:index/:recordHash", authMiddleware, async (req, res) => {
  try {
    const { studentId, index, recordHash } = req.params;
    const verified = await contract.verifyRecord(studentId, Number(index), recordHash);
    return res.json({ verified });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Verification failed" });
  }
});

module.exports = router;
