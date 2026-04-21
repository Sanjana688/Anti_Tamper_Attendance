import { ethers } from "ethers";
import contractAbi from "../abi/Attendance.json";

const contractAddress = import.meta.env.VITE_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000";

async function getEthereumProvider() {
  if (!window.ethereum) {
    throw new Error("MetaMask is required for blockchain transactions.");
  }
  await window.ethereum.request({ method: "eth_requestAccounts" });
  return new ethers.BrowserProvider(window.ethereum);
}

export async function markAttendanceOnChain({ studentId, subject, status }) {
  try {
    const provider = await getEthereumProvider();
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(contractAddress, contractAbi.abi, signer);

    const dataHash = ethers.keccak256(
      ethers.toUtf8Bytes(`${studentId}:${subject}:${status}:${new Date().toISOString()}`)
    );

    const tx = await contract.markAttendance(studentId, subject, status, dataHash);
    const receipt = await tx.wait();
    return receipt.transactionHash;
  } catch (error) {
    return error.message || "MetaMask transaction failed";
  }
}
