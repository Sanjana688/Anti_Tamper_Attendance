const path = require("path");
const { ethers } = require("ethers");
const contractAbiSource = require("../abi/Attendance.json");
const contractAbi = contractAbiSource.abi || contractAbiSource;

const rpcUrl = process.env.RPC_URL || "http://127.0.0.1:7545";
const contractAddress = process.env.CONTRACT_ADDRESS || "0xd8b934580fcE35a11B58C6D73aDeE468a2833fa8";

const provider = new ethers.JsonRpcProvider(rpcUrl);

const rawPrivateKey = process.env.PRIVATE_KEY || "";
const hasValidPrivateKey = /^0x[a-fA-F0-9]{64}$/.test(rawPrivateKey);
const wallet = hasValidPrivateKey ? new ethers.Wallet(rawPrivateKey, provider) : null;

if (rawPrivateKey && !hasValidPrivateKey) {
  console.warn("WARNING: PRIVATE_KEY is set but invalid. Backend blockchain writes will not work until a valid key is provided.");
}

const signer = wallet || provider;
const contract = new ethers.Contract(contractAddress, contractAbi, signer);

module.exports = { provider, wallet, contract };

