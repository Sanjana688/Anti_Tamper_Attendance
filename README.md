# Anti-Tamper Attendance System using Blockchain

This project demonstrates a full-stack attendance system secured with Ethereum blockchain technology to prevent proxy attendance and data tampering.

## Overview
- Attendance records are stored immutably on Ethereum using a smart contract.
- Roles: Admin, Faculty, Student.
- Faculty and admin can mark attendance.
- Students can view attendance records.
- Authentication is handled by backend JWT tokens.
- MetaMask is used for on-chain attendance transactions.

## Project Structure
```
Attendence.project/
├─ backend/
│  ├─ abi/Attendance.json
│  ├─ contracts/
│  ├─ data/users.json
│  ├─ scripts/deploy.js
│  ├─ utils/auth.js
│  ├─ utils/contract.js
│  ├─ utils/data.js
│  ├─ routes/attendance.js
│  ├─ server.js
│  ├─ package.json
│  ├─ hardhat.config.js
│  └─ .env.example
├─ frontend/
│  ├─ src/
│  │  ├─ abi/Attendance.json
│  │  ├─ components/
│  │  ├─ services/
│  │  ├─ App.jsx
│  │  ├─ App.css
│  │  └─ main.jsx
│  ├─ package.json
│  ├─ vite.config.js
│  └─ .env.example
├─ contracts/Attendance.sol
└─ README.md
```

## Smart Contract
The Solidity contract is located at `contracts/Attendance.sol` and supports:
- `markAttendance` to add a new attendance record
- duplicate prevention with hashed entry checks
- `getAttendanceByStudent` to fetch records by student ID
- `verifyRecord` for integrity checks
- `AttendanceMarked` event logging

## Backend
The backend is an Express server in `backend/`.
- `POST /api/auth/register` to create accounts
- `POST /api/auth/login` to authenticate
- `GET /api/auth/me` to fetch profile data
- `POST /api/attendance/mark` to write attendance via blockchain
- `GET /api/attendance/student/:studentId` to read on-chain attendance
- `GET /api/attendance/verify/:studentId/:index/:recordHash` to verify a record

Sample users are created automatically when the backend starts:
- admin@university.edu / Admin@123
- faculty@university.edu / Faculty@123
- student@university.edu / Student@123

## Frontend
React application in `frontend/` provides:
- Login and registration
- Dashboard for each role
- Attendance marking page using MetaMask
- Attendance viewing page

MetaMask transactions are handled in `frontend/src/services/ethereum.js`.

## Setup instructions

### 1. Install dependencies

Open two terminals.

#### Backend
```
cd backend
npm install
```

#### Frontend
```
cd frontend
npm install
```

### 2. Configure environment

Copy `.env.example` files in both `backend/` and `frontend/`.

#### Backend `.env`
```
JWT_SECRET=super_secret_attendance
RPC_URL=http://127.0.0.1:7545
PRIVATE_KEY=your_ganache_private_key
CONTRACT_ADDRESS=0xYourDeployedContractAddress
GANACHE_URL=http://127.0.0.1:7545
SEPOLIA_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID
```

#### Frontend `.env`
```
VITE_API_URL=http://localhost:4000
VITE_CONTRACT_ADDRESS=0xYourDeployedContractAddress
```

### 3. Deploy smart contract locally

Start Ganache or local Ethereum node on `http://127.0.0.1:7545`.

```
cd backend
npx hardhat run scripts/deploy.js --network ganache
```

Copy the contract address from the deployment output into both backend and frontend `.env` files.

### 4. Start the backend

```
cd backend
npm start
```

### 5. Start the frontend

```
cd frontend
npm run dev
```

### 6. Use the app
- Open the frontend URL shown by Vite.
- Connect MetaMask to the local Ganache network.
- Login as faculty or admin to mark attendance.
- Login as student to view attendance.

## Deploy to Sepolia testnet

1. Update `backend/.env` with `SEPOLIA_URL` and `PRIVATE_KEY`.
2. Run deployment:
```
cd backend
npx hardhat run scripts/deploy.js --network sepolia
```
3. Update frontend `VITE_CONTRACT_ADDRESS` to the deployed contract address.
4. Make sure MetaMask is connected to Sepolia and has test ETH.

## Notes
- Attendance records are hashed before being written on-chain to preserve integrity.
- Duplicate entries are prevented using a unique hash lookup.
- The backend reads blockchain data and the frontend shows transparency to users.

## UI description
- Clean dashboard layout for each role
- Buttons switch between attendance marking and viewing pages
- Transaction hash is displayed after successful MetaMask submission
- Students can query their own records securely
