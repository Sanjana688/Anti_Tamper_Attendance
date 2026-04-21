const fs = require("fs-extra");
const path = require("path");
const bcrypt = require("bcryptjs");

const dataDir = path.join(__dirname, "..", "data");
const userFile = path.join(dataDir, "users.json");

const sampleUsers = [
  {
    id: "admin-1",
    name: "Admin User",
    email: "admin@university.edu",
    password: "Admin@123",
    role: "admin",
    studentId: "ADMIN001"
  },
  {
    id: "faculty-1",
    name: "Faculty User",
    email: "faculty@university.edu",
    password: "Faculty@123",
    role: "faculty",
    studentId: "FAC001"
  },
  {
    id: "student-1",
    name: "Student User",
    email: "student@university.edu",
    password: "Student@123",
    role: "student",
    studentId: "STU1001"
  }
];

async function ensureData() {
  await fs.ensureDir(dataDir);

  if (!(await fs.pathExists(userFile))) {
    const users = await Promise.all(
      sampleUsers.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10)
      }))
    );
    await fs.writeJson(userFile, users, { spaces: 2 });
  } else {
    const current = await fs.readJson(userFile);
    if (!Array.isArray(current) || current.length === 0) {
      const users = await Promise.all(
        sampleUsers.map(async (user) => ({
          ...user,
          password: await bcrypt.hash(user.password, 10)
        }))
      );
      await fs.writeJson(userFile, users, { spaces: 2 });
    }
  }
}

async function loadUsers() {
  await ensureData();
  return fs.readJson(userFile);
}

async function saveUsers(users) {
  await fs.ensureDir(dataDir);
  return fs.writeJson(userFile, users, { spaces: 2 });
}

module.exports = { loadUsers, saveUsers, ensureData };
