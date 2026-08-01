import { createAgentWallet } from "../src/services/agentWallet.js";
import dotenv from "dotenv";
dotenv.config();

async function main() {
  console.log("\n🤖 Creating Arcane Agent Wallet...");
  try {
    const wallet = await createAgentWallet("Arcane Agent");
    console.log("\n✅ Agent Wallet Created!");
    console.log(`   Wallet ID : ${wallet.id}`);
    console.log(`   Address   : ${wallet.address}`);
    console.log(`   Network   : ${wallet.blockchain}`);
    console.log("\nAdd to .env:");
    console.log(`AGENT_WALLET_ID=${wallet.id}`);
    console.log(`AGENT_WALLET_ADDRESS=${wallet.address}`);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}

main();
