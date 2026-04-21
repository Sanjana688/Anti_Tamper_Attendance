require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const { loadUsers, saveUsers, ensureData } = require("./utils/data");
const { signToken, authMiddleware } = require("./utils/auth");
const attendanceRouter = require("./routes/attendance");

const app = express();
app.use(cors());
app.use(express.json());

async function startServer() {
  await ensureData();

  app.post("/api/auth/register", async (req, res) => {
    try {
      const { name, email, password, role, studentId } = req.body;
      if (!name || !email || !password || !role) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const users = await loadUsers();
      if (users.some((user) => user.email === email)) {
        return res.status(409).json({ message: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = {
        id: `user-${Date.now()}`,
        name,
        email,
        password: hashedPassword,
        role,
        studentId: studentId || ""
      };

      users.push(newUser);
      await saveUsers(users);

      return res.json({
        token: signToken(newUser),
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          studentId: newUser.studentId
        }
      });
    } catch (error) {
      return res.status(500).json({ message: error.message || "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      const users = await loadUsers();
      const user = users.find((item) => item.email === email);
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const passwordMatches = await bcrypt.compare(password, user.password);
      if (!passwordMatches) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      return res.json({
        token: signToken(user),
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          studentId: user.studentId
        }
      });
    } catch (error) {
      return res.status(500).json({ message: error.message || "Login failed" });
    }
  });

  app.get("/api/auth/me", authMiddleware, async (req, res) => {
    try {
      const users = await loadUsers();
      const user = users.find((item) => item.id === req.user.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      return res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        studentId: user.studentId
      });
    } catch (error) {
      return res.status(500).json({ message: error.message || "Could not fetch user profile" });
    }
  });

  app.use("/api/attendance", attendanceRouter);

  app.get("/api/status", (req, res) => {
    res.json({ message: "Anti-Tamper Attendance backend is running" });
  });

  const defaultPort = Number(process.env.PORT) || 4000;
  const fallbackPort = defaultPort + 1;

  function listenOnPort(port) {
    const server = app.listen(port, () => {
      console.log(`Backend server running on http://localhost:${port}`);
    });

    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        if (port === defaultPort) {
          console.warn(`Port ${port} is already in use. Trying fallback port ${fallbackPort}...`);
          listenOnPort(fallbackPort);
        } else {
          console.error(`Port ${port} is already in use. Please free the port or set a different PORT in .env.`);
          process.exit(1);
        }
      } else {
        throw error;
      }
    });
  }

  listenOnPort(defaultPort);
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
});
