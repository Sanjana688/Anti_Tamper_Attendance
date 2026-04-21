import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:4000";
const api = axios.create({ baseURL });

export async function loginUser(payload) {
  try {
    const response = await api.post("/api/auth/login", payload);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, message: error.response?.data?.message || error.message };
  }
}

export async function registerUser(payload) {
  try {
    const response = await api.post("/api/auth/register", payload);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, message: error.response?.data?.message || error.message };
  }
}

export async function getCurrentUser(token) {
  try {
    const response = await api.get("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` }
    });
    return { success: true, user: response.data };
  } catch (error) {
    return { success: false, message: error.response?.data?.message || error.message };
  }
}

export async function getStudentAttendance(studentId, token) {
  try {
    const response = await api.get(`/api/attendance/student/${studentId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return { success: true, records: response.data.records };
  } catch (error) {
    return { success: false, message: error.response?.data?.message || error.message };
  }
}
